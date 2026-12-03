# Ifeanyi Solomon Uneze — Cybersecurity Portfolio

SOC Analyst · Blue Team portfolio. Plain HTML/CSS/JS, no build step.

Live at **https://officialupright.github.io**

## Projects
| Project | Type | Link |
|---|---|---|
| Cloud Incident Response | Incident response | [repo](https://github.com/officialupright/cloud-incident-response) · [briefing](cloud-incident-response/briefing.html) |
| SOC Home Lab | Home lab (Wazuh, Sysmon, Atomic Red Team) | [repo](https://github.com/officialupright/soc-home-lab) |
| Splunk Threat Detection | Detections (SPL) | [repo](https://github.com/officialupright/splunk-threat-detection) |
| Phishing Analysis Playbook | Playbook (Python IOC extractor) | [repo](https://github.com/officialupright/phishing-analysis-playbook) |
| Malware Sandbox Analysis | Malware analysis (ANY.RUN, Emmenhtal loader) | [report](malware-sandbox-analysis/report.html) |
| Network Traffic Analysis | Wireshark, Zeek | in progress |

## Editing the site
- `index.html` — content (about, skills, projects, certs, contact links)
- `style.css` — colours and layout
- `script.js` — intro terminal animation, matrix background, scroll reveal and stat counters
- `cloud-incident-response/`, `malware-sandbox-analysis/` — standalone project report pages

Projects are listed by hand in the `#projects` section of `index.html`; copy an existing
`<article class="project">` block to add a new one. To update the site, edit a file here on
GitHub and commit — GitHub Pages redeploys in a minute or two.
