-- PIB's RSS endpoint answers in Hindi unless `reg` is given as well as `Regid`,
-- so the English source was collecting Hindi headlines. Add `reg=3`.

UPDATE content.current_affairs_sources
SET feed_url = 'https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3&reg=3',
    updated_at = now()
WHERE source_key = 'pib';
