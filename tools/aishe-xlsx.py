"""Turn an AISHE HE Directory Excel export into a TSV under data-src/aishe/.

The Excel files come from the official directory, https://dashboard.aishe.gov.in/hedirectory
(Department of Higher Education, Ministry of Education; hosted by NIC), using its Excel button
with State = ALL. Run once per downloaded file:

    python3 tools/aishe-xlsx.py universities path/to/University-ALL.xlsx
    python3 tools/aishe-xlsx.py colleges     path/to/College-ALL.xlsx
    python3 tools/aishe-xlsx.py standalone   path/to/Standalone-ALL.xlsx

Needs openpyxl (pip install openpyxl). Rows are copied as they are; only spaces are tidied.
"""
import json, re, sys
import openpyxl

kind, path = sys.argv[1], sys.argv[2]
assert kind in ('universities', 'colleges', 'standalone'), kind
ws = openpyxl.load_workbook(path, read_only=True).worksheets[0]
rows = list(ws.iter_rows(values_only=True))
title = (rows[0][0] or '').strip()
m = re.search(r'As on Date:\s*([0-9-]+)', str(rows[1][0] or ''))
assert m, 'No "As on Date" line in row 2'
day, month, year = m.group(1).split('-')
head_i = next(i for i, r in enumerate(rows[:10]) if r and str(r[0]).strip().lower() == 'aishe code')
head = [str(h).strip() for h in rows[head_i] if h is not None]
clean = lambda v: '' if v is None else re.sub(r'\s+', ' ', str(v)).strip()
body = [[clean(v) for v in r[:len(head)]] for r in rows[head_i + 1:] if r and r[0]]
with open(f'data-src/aishe/{kind}.tsv', 'w', encoding='utf-8') as f:
    f.write('\t'.join(head) + '\n')
    for r in body:
        f.write('\t'.join(r) + '\n')
with open(f'data-src/aishe/{kind}.meta.json', 'w', encoding='utf-8') as f:
    json.dump({'title': title, 'asOn': f'{year}-{month}-{day}', 'rows': len(body), 'columns': head}, f, indent=1)
print(kind, len(body), 'rows, as on', f'{year}-{month}-{day}', head)
