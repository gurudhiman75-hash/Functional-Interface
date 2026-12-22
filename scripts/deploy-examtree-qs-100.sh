#!/usr/bin/env bash
# Run from the Examtree checkout. Only the committed New-main tree goes to Cloud Build.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
git fetch origin refs/heads/New-main
sha=$(git rev-parse --verify 'FETCH_HEAD^{commit}')
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
git archive "$sha" | tar -x -C "$tmp"
cd "$tmp"
flags=(--project=sarbedutech --region=asia-south1)
services=(examtree-universal-prod examtree-qs-receiver-prod examtree-api)
configs=(qs-prod-universal-worker qs-prod-task-receiver cloudrun-api)
suffix="p${sha:0:8}-$(date +%s)"
echo "Deploying New-main $sha to sarbedutech in asia-south1"
for s in "${services[@]}"; do
  echo "Previous traffic for $s"
  gcloud run services describe "$s" "${flags[@]}" --format='yaml(status.traffic)'
done
for i in 0 1 2; do
  s=${services[$i]}
  image="asia-south1-docker.pkg.dev/sarbedutech/examtree-workers/$s:$suffix"
  gcloud builds submit . "${flags[@]}" \
    --config="cloudbuild.examtree-${configs[$i]}.yaml" \
    --ignore-file=Dockerfile.question-studio-worker.dockerignore \
    --substitutions="_IMAGE=$image"
  gcloud run services update "$s" "${flags[@]}" \
    --image="$image" --revision-suffix="$suffix" --no-traffic
done
# Promote only the exact revisions just staged. Do not move existing tag URLs.
for s in "${services[@]}"; do
  revision="$s-$suffix"
  gcloud run services update-traffic "$s" "${flags[@]}" --to-revisions="$revision=100"
  gcloud run services describe "$s" "${flags[@]}" --format='json(status.traffic)' |
    python3 -c 'import json,sys
rows=json.load(sys.stdin)["status"]["traffic"]
print(json.dumps(rows,indent=2))
if sum(int(r.get("percent") or 0) for r in rows if r.get("revisionName")==sys.argv[1]) != 100:
    sys.exit("Traffic verification failed for "+sys.argv[1])' "$revision"
done
