# Module 11 Lab — Backups & Forensics (Windows)

![Last updated](https://img.shields.io/badge/last%20updated-2026--08--17-informational)

**One-line outcome:** Configure and run an automated Windows backup to a secondary disk, validate a software patch with before/after evidence + release notes, and document a practical forensic order of volatility.

---

## Problem / Objectives

- Set up an **automatic** backup targeting a **different physical disk** (not simple sync).
- Capture evidence of **source/destination**, **schedule**, and a **successful run**.
- Perform a **software update**, show **before/after versions**, and attach **release notes**.
- Summarize **forensic order of volatility** and why it matters during incident response.

---

## Environment & Prerequisites (versions)

- **OS:** Windows Server 2019/2022 or Windows 10/11 (with admin PowerShell)
- **Backup tool:** Windows Server Backup (`wbadmin`) or Windows client imaging
- **Storage:** Secondary disk (e.g., `E:`) with sufficient free space
- **PowerShell:** 5.1+

---

## Steps Summary

### Backups
- Add/verify a **secondary disk** (e.g., `E:`) and label it (e.g., `backup`).
- (Server) Install **Windows Server Backup**: *Add Roles and Features → Windows Server Backup*.
- Configure a **scheduled backup** targeting `E:\`:
  - Select critical volumes or chosen folders on `C:\` as **source**.
  - Set **destination** to `E:\`.
  - Choose a **daily** schedule (or more frequent as needed).
- Run an **initial on-demand** backup to confirm success.
- Record backup metadata:
  ```powershell
  wbadmin get versions
  wbadmin get items -version:<VersionIdentifier>


## Patching
- Open the target app and capture About screen (before version).
- Apply the update; capture About screen (after version).
- Save official release notes for the exact version.

## Forensics (Order of Volatility)
- Draft a short note on order of volatility (e.g., CPU registers/Cache → RAM → Network state → Running processes → Disk → Backups/Archives).
- Tie the concept to how quick triage preserves highly volatile evidence.

## Results & Validation
- Backup completes successfully to E:\WindowsImageBackup\....
- wbadmin get versions shows a current Version identifier (e.g., 11/06/2025-00:45).
- wbadmin get items -version:<id> lists included volumes/files.
- Patched application shows updated version that matches release notes.
- All evidence screenshots exist under /artifacts.

## Commands & Useful Paths
# List backup versions
wbadmin get versions

# List items captured in a specific backup version
wbadmin get items -version:11/06/2025-00:45

# Restore overview (image-based):
1. Boot Windows install media → Repair your computer
2. Troubleshoot → System Image Recovery
3. Point to E:\WindowsImageBackup and follow the wizard.

# Verify Edge version (example):
- Navigate to edge://settings/help

## What I Learned
- Why snapshots ≠ backups and the value of off-disk copies.
- How to schedule and validate automated Windows backups.
- How to prove patching with before/after evidence and vendor notes.
- Practical forensic order of volatility and live-state capture urgency.
- Using wbadmin for auditable version/item enumeration.

## Troubleshooting Notes
- Don’t target the same physical disk as the source; use a separate disk or network share.
- If wbadmin isn’t available, add Windows Server Backup (Server) or use client imaging.
- Check VSS (Volume Shadow Copy Service); failed writers can break backups.
- Some apps require a restart before the new version displays in About.
- If get items returns nothing, verify the exact version identifier format.

## Next Steps / Extensions
- Add a cloud copy (object storage) to move toward 3-2-1 backups.
- Script a weekly integrity check that confirms fresh backup timestamps.
- Expand forensics with winpmem/Velociraptor/KAPE and hashing + chain of custody.
- Run a timed restore drill and record RTO/RPO.

## License & Attribution

Code and documentation: MIT License (see LICENSE).

Lab write-up authored by Jaden Maciel-Shapiro; course materials referenced for structure and evaluation criteria.