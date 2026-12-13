"""Makes SAMPLE lead data for the CAI 2100C capstone. Every row is invented. Not a real company.
Run:  python make_leads.py   ->  sample_leads.csv (500 rows). Standard library only."""
import csv, random, math
random.seed(2027)
rows = []
for i in range(1, 501):
    source = random.choices(["search", "referral", "social", "ads"], [35, 20, 25, 20])[0]
    size = random.choice([5, 10, 25, 50, 100, 250, 500])
    pages = max(1, int(random.gauss(6, 3)))
    opened = min(8, max(0, int(random.gauss(3, 2))))
    z = -3.2 + 0.9*(source == "referral") + 0.003*size + 0.18*pages + 0.25*opened
    p = 1 / (1 + math.exp(-z))
    bought = 1 if random.random() < p else 0
    if random.random() < 0.04: pages = ""        # a few blanks to clean (lesson 1-3)
    if random.random() < 0.01: size = -5         # a few impossible values to catch
    rows.append([i, source, size, pages, opened, bought])
with open("sample_leads.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["lead_id", "source", "company_size", "pages_viewed", "emails_opened", "bought"]); w.writerows(rows)
print("wrote sample_leads.csv", len(rows), "rows; bought rate", round(sum(r[5] for r in rows)/len(rows), 3))
