# Net-Script Marketing Video Roadmap & Script Specification

This document details the planned video marketing campaign for **Net-Script** and provides the execution script for the teaser video.

---

## Part 1: Video Roadmap

| Video | Title | Core Concept | Target Duration | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Video 1** | **The SSH Connection Failure** | Teaser: Manual troubleshooting struggle vs. instant Net-Script resolution. | 60–90 seconds | **Script Ready** |
| **Video 2** | **Deep Dive: PathFinder** | Technical walkthrough of L3 routing, NAT translation, VRFs, and asymmetric paths. | 3–5 minutes | Planned |
| **Video 3** | **Policy Optimization & Hygiene** | Clean up shadowed rules, duplicates, and enforce Global Security Policies. | 3–4 minutes | Planned |
| **Video 4** | **Change Management & ITSM** | Safe provisioning deployment, risk analysis, and Jira/ServiceNow approvals. | 3 minutes | Planned |
| **Video 5** | **The Licensing Portal** | Generating, downloading, and activating crypto-signed licenses. | 2 minutes | Planned |

---

## Part 2: Video 1 Script — "The SSH Failure"

* **Objective:** Capture the pain of manual multi-hop troubleshooting and introduce Net-Script as the ultimate resolution.
* **Flow Video Assets Kept:**
  * **Scene 2 Clip (Datacenter):** `Initial_Scene_-_2026-07-10_202607101258.mp4` (Datacenter rack and blinking switch LEDs)
  * **Scene 3 Clip (Manual Friction):** `Initial_Scene_-_2026-07-10_202607101258_2.mp4` (Engineer side-profile working at workstation)
* **Lab Variables Used:**
  * **Source Host:** `10.248.11.2` (Laptop connected to `R1`)
  * **Destination Host:** `5.5.5.5` (Loopback interface on `R5`)
  * **Service/Port:** SSH (`TCP/22`)
  * **Failure Point:** SSH fails due to a policy/route blocker.

### Script Storyboard

| Scene | Visual (What to record or edit on screen) | Audio / Voiceover (Narration in English) |
| :--- | :--- | :--- |
| **1. Intro (0-5s)** | **Visual:** Cinematic helicopter night view of city buildings (Cairo). <br> Text overlay appears slowly: <br> *Cairo, Egypt* <br> *July 10, 2026 — 02:50 AM* <br> Zoom/descend slowly into the headquarters building. | *(Sound of low rumble / atmospheric synth pads)* |
| **2. Datacenter (5-10s)** | **Visual:** Play **Scene 2 Clip** from Google Flow (Slow cinematic pan of switch lights and cables). | *"Complexity is the silent tax on every enterprise network."* |
| **3. Manual Friction (10-17s)** | **Visual:** Play **Scene 3 Clip** from Google Flow (Engineer side-profile working at screen). | *"Manual tasks and fragmented data hide the truth of your infrastructure."* |
| **4. The Alert (17-25s)** | **Visual:** Overlay a clean mock email alert window on-screen: <br> `From: noc-alerts@enterprise.com` <br> `Subject: CRITICAL: Connection Refused - SSH to 5.5.5.5` <br> `Body: Alert triggered from 10.248.11.2 trying to reach 5.5.5.5:22.` <br> Zoom in on a command terminal trying to connect: <br> `ssh admin@5.5.5.5 -p 22` <br> `ssh: connect to host 5.5.5.5 port 22: Connection timed out` | *"A new alert comes in. Critical SSH communication to a core loopback is down. The clock is ticking."* |
| **5. The Manual Hunt (25-45s)** | **Visual:** Record your screen doing manual CLI commands: <br> 1. Terminal window SSH'd into `R1`: Run `show ip route 5.5.5.5` (shows next hop is `R2`). <br> 2. Open another tab, SSH into `R2`: Run `show ip route 5.5.5.5`. <br> 3. Open a text editor displaying a massive, confusing router ACL configuration, scrolling frantically. | *"You log into router one. Run a route lookup. Hop to router two. Check neighbor tables. You scroll through thousands of lines of access control lists. Where is the drop?"* |
| **6. Transition (45-50s)** | **Visual:** Smooth fade transition to the Net-Script browser tab (Operations Command Center dashboard resolving in Dark Theme). | *"Stop guessing. Start verifying."* |
| **7. The Solution (50-75s)** | **Visual:** Record your screen inside Net-Script: <br> 1. Go to **Path Finder**. <br> 2. Fill inputs: Source `10.248.11.2`, Destination `5.5.5.5`, Protocol `tcp`, Port `22`. <br> 3. Click **Trace**. <br> 4. The path graph draws instantly: `R1` ➔ `R2` ➔ `R3` [Red Drop Icon]. <br> 5. Click the red drop to show the matched blocking ACL rule ID. | *"With Net-Script, you input the flow coordinates. Click Trace. Instantly, the engine maps the entire path across your multi-vendor network and flags the exact rule blocking your traffic."* |
| **8. Remediation & Outro (75-90s)** | **Visual:** <br> 1. Click **Remediate / Provision** inside Net-Script. <br> 2. Show the CLI command generator window. <br> 3. Fade to the brand logo on a dark background: <br> **Net-Script** <br> *Engineering Intelligence. Automated.* | *"Generate the fix, verify the rules, and restore connectivity in seconds. Net-Script. Engineering Intelligence. Automated."* |

