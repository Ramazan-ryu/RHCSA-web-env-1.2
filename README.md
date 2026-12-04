<div align="center">

# 🐧 RHCSA Web Env 1.2

**A browser-based trainer for the RHCSA (EX200) hands-on exam.**
Load your own questions, solve them in a Red Hat terminal emulator, and the trainer grades the result for you.

[![Open Live Demo](https://img.shields.io/badge/▶_Open_the_trainer-c8102e?style=for-the-badge)](https://ramazan-ryu.github.io/RHCSA-web-env-1.2/)
&nbsp;
![HTML](https://img.shields.io/badge/HTML%2FCSS%2FJS-single_file-151515?style=for-the-badge)
![No backend](https://img.shields.io/badge/backend-none-1c7c43?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-555?style=for-the-badge)

<img src="assets/screenshot.png" alt="Trainer: task, auto-grading and terminal" width="900">

</div>

---

## ✨ Features

| | |
|---|---|
| 💻 **Terminal in the browser** | A Bash-like shell over a virtual RHEL 10 filesystem: pipes `\|`, redirects `>` `>>` `2>`, `&&` `\|\|` `;`, globs `*`, variables `$HOME` `$?`, history ↑/↓, context-aware **Tab** completion (Tab Tab — list of options; on phones — Tab ↑ ↓ buttons) |
| ✅ **Auto-grading** | After you solve a task, press "Check": the trainer inspects the *system state* (users, permissions, ACLs, cron, disks, LVM, swap, mounts, SELinux, services, firewall, etc.), not the commands you typed |
| 💡 **Error feedback** | When a check fails you get a specific hint under each ✗ ("group exists, but the setgid bit is missing", "LV is 190M, expected 280–320M — did you forget `-r`?"); risky steps raise an "are you sure?" warning; actions are logged — `journalctl`, `tail /var/log/messages` |
| 🌍 **Five languages** | The interface switches between Russian, English, Turkish, Azerbaijani and German (selector in the header) |
| 📥 **Your own questions** | Paste text or load a `.txt` / `.md` / `.json` file. Dump formats like `Question 1 of 111` / `SIMULATION -` are recognized automatically |
| 🧪 **Quizzes and practice** | Multiple-choice questions `A) B) C)` (single or multiple answers) and hands-on terminal tasks |
| 🔁 **Clean environment** | Every task gets its own fresh system (disks `vda`/`vdb`/`vdc`, VG `rhel`); `SETUP:` can pre-create the users, files and partitions a task needs |
| 📊 **Progress** | Modes "in order", "shuffled", "new only", "mistakes only". Progress is stored in `localStorage` |
| 📖 **Exam-like help** | `man`, `man -k`, `apropos`, `<cmd> --help`, `help` |
| 🌗 **Light and dark theme** | Follows the system theme |

<details>
<summary><b>🖼 Dark theme</b></summary>
<br>
<img src="assets/screenshot-dark.png" alt="Dark theme" width="900">
</details>

## 🚀 Running it

**Online:** https://ramazan-ryu.github.io/RHCSA-web-env-1.2/

**Locally:** it is a single file with no dependencies.

```bash
git clone https://github.com/Ramazan-ryu/RHCSA-web-env-1.2.git
cd RHCSA-web-env-1.2
xdg-open index.html      # or just open the file in a browser
```

## 🛠 What the emulator can do

| Area | Commands |
|---|---|
| Files and directories | `ls` `cd` `pwd` `mkdir -p` `rmdir` `touch` `cp -r/-a` `mv` `rm -rf` `ln -s` `stat` `tree` `file` |
| Permissions and ACLs | `chmod` (numeric and symbolic, `g+s`, `+t`) `chown` `chgrp` `umask` `setfacl` `getfacl` |
| Users and groups | `useradd` `usermod -aG` `userdel -r` `groupadd` `groupdel` `groupmod` `gpasswd` `passwd --stdin` `chage` `id` `groups` `getent` |
| Text | `cat` `echo` `grep` `head` `tail` `wc` `sort` `uniq` `cut` `tr` `tee` `find … -exec` |
| Packages and repositories | `dnf`/`yum install`, `dnf config-manager --add-repo`, `dnf repolist`, `rpm -q`. Without a configured `.repo`, installation fails — just like on a real system |
| Services and network | `systemctl enable --now / start / status / is-enabled`, `firewall-cmd --permanent --add-service / --reload` |
| Scheduler | `crontab -e / -l / -r -u user` with syntax checking, `at` / `atq` / `atrm` |
| Disks and partitions | `lsblk` `blkid` `df` `free` `parted` (including `-s`) `fdisk` / `gdisk` (interactive) `partprobe` |
| LVM | `pvcreate` `pvs` `pvdisplay` `pvremove` `vgcreate -s` `vgextend` `vgs` `vgdisplay` `vgremove` `lvcreate -l/-L -n` `lvextend [-r]` `lvreduce` `lvresize` `lvs` `lvdisplay` `lvremove` |
| Filesystems and swap | `mkfs.ext4` / `mkfs.xfs` / `mkfs.vfat` / `mkfs -t`, `mkswap` `swapon [-a/-s]` `swapoff`, `mount [-a/-t]` `umount` `findmnt`, `resize2fs` `xfs_growfs` `e2fsck`. `/etc/fstab` is the source of truth: `mount -a` / `swapon -a` activate entries and complain about a bad line |
| SELinux and sudo | `getenforce` `setenforce 0/1`, `getsebool` `setsebool -P`, `visudo` / `sudoedit` (editor window) |
| Journal | `journalctl -u/-xe/-b/-p`, `tail /var/log/messages` — shows which service failed to start or which mount failed |
| Misc | `hostnamectl set-hostname`, `nano` / `vim` (editor window), `history`, `clear` |

> [!NOTE]
> This is a **simulator**, not a virtual machine. Disks, partitions, LVM, swap, mounting and `/etc/fstab` are now emulated, along with SELinux mode, booleans and sudo drop-ins — those tasks are graded automatically. Not yet emulated: static networking / `nmcli`, routing and `iptables`, kernel upgrade and GRUB, LDAP / autofs / NIS, the NFS **server** (exports), containers, SSH keys, and SELinux file contexts (`semanage fcontext` / `restorecon`). Such tasks can still be solved, compared against the solution, and marked "Solved / Wrong" by hand. Practice them on a real VM (RHEL, Rocky Linux or AlmaLinux).

## 📝 Question format

```text
Question 13 of 111
Create user alice with UID 2001 and supplementary group devops.
SETUP: groupadd devops
SOLUTION: useradd -u 2001 -G devops alice
CHECK: user alice; uid alice 2001; ingroup alice devops

Question 14 of 111
Which file stores groups?
A) /etc/group
B) /etc/groups
Answer: A
Explanation: /etc/group — the list of groups and their members.
```

* A question starts with `1.`, `12)`, `Question 5`, `Question 5 of 111` or `###`. You can put a blank line or `---` between questions.
* `SETUP:` — commands run before the task (optional).
* `ANSWER:` / `SOLUTION:` — the solution; for quizzes use letters `A`, `A, C`, or mark an option with a star `*`.
* `CHECK:` — state checks separated by `;`. Without `CHECK` the task is marked by hand.

<details>
<summary><b>📋 All CHECK checks</b></summary>

| Check | What it verifies |
|---|---|
| `dir P` · `file P` · `exists P` · `nofile P` | a directory / file exists or not |
| `link P TARGET` | a symbolic link |
| `perm P 2770` · `noexec P` · `othersread P` | permissions |
| `owner P user:group` (or `:group`) | owner |
| `acl P u:natasha rw-` | an ACL entry |
| `contains P text` · `notcontains P text` · `anyfile DIR text` | file contents |
| `user U` · `nouser U` · `uid U N` · `shell U SH` · `home U DIR` · `password U` · `locked U` | users |
| `group G` · `nogroup G` · `gid G N` · `ingroup U G` · `notingroup U G` · `primary U G` | groups |
| `cron U "23 14 * * *" command` · `atjob` | scheduler |
| `pkg NAME` · `enabled SVC` · `active SVC` · `fw SERVICE` · `repo [baseurl]` | packages, services, firewall, repositories |
| `pv DEV` · `vg NAME [pe MiB]` · `lv VG NAME` · `lvsize VG NAME MIN MAX` | LVM |
| `fs DEV TYPE` · `mounted TARGET [SRC]` · `fstab TARGET` · `swap MIN` | filesystems, mounting, swap |
| `selinux enforcing/permissive` · `sebool NAME on/off` · `target NAME` | SELinux, boot target |
| `hostname NAME` · `maxdays U N` | misc |

</details>

JSON is supported too:

```json
[{"question": "…", "options": ["…", "…"], "answer": "B", "solution": "…", "check": "dir /x", "setup": "…"}]
```

## 📚 Ready-made question sets

| File | What's inside |
|---|---|
| [`questions/rhcsa-ex200-current.txt`](questions/rhcsa-ex200-current.txt) | **24 tasks on the current EX200 exam objectives** (RHEL 10), across every topic: tools, operating the system, local storage and LVM, filesystems, deployment, networking, users and groups, security. All auto-graded. **Loaded by default.** |
| [`questions/rhcsa-exam-111.txt`](questions/rhcsa-exam-111.txt) | **A full bank of 111 tasks** with model solutions (from the hands-on exam). Auto-graded where the simulator supports it (31 tasks); the rest show the solution and are marked by hand. Loaded via "Load questions". |
| **RHEL 9 group** — [`rhcsa9-exam-A.txt`](questions/rhcsa9-exam-A.txt), [`-B`](questions/rhcsa9-exam-B.txt), [`-C`](questions/rhcsa9-exam-C.txt) | **3 full-exam variants of 24 tasks each** for RHEL 9 EX200 candidates. All 10 objectives, in objective order. No Flatpak. 22 auto-graded tasks per variant. |
| **RHEL 10 group** — [`rhcsa10-exam-A.txt`](questions/rhcsa10-exam-A.txt), [`-B`](questions/rhcsa10-exam-B.txt), [`-C`](questions/rhcsa10-exam-C.txt) | **3 full-exam variants of 24 tasks each** for RHEL 10 EX200 candidates. The same, plus RHEL 10 tasks: Flatpak and a systemd timer (marked by hand). |
| [`questions/rhcsa-objectives-24.txt`](questions/rhcsa-objectives-24.txt) | **24 tasks, one to three per each of the 10 official RHCSA objective categories** (tools, software, scripts, operating the system, local storage, filesystems, deployment, networking, users/groups, security). 23 auto-graded, 1 (Flatpak) marked by hand. Loaded via "Load questions". |
| [`questions/rhcsa10-mock.txt`](questions/rhcsa10-mock.txt) | **40 tasks from a recent RHCSA 10 mock exam** (networking/hostname, DNF repositories, SELinux port, users and groups, cron, chrony, grep/find, tar, umask, sudo, ACL, links, swap, LVM, at, systemd timer). 38 auto-graded, 2 marked by hand. Loaded via "Load questions". |
| [`questions/rhcsa-sample-30.txt`](questions/rhcsa-sample-30.txt) | The earlier 30-task demo set. |

## 🧱 Layout

```
index.html                         ← the whole app: UI, shell emulator, parser, checks
questions/rhcsa-ex200-current.txt  ← default set (24 tasks, current objectives)
questions/rhcsa-exam-111.txt       ← full bank of 111 tasks
questions/rhcsa9-exam-{A,B,C}.txt  ← RHEL 9 group: 3 variants of 24 tasks
questions/rhcsa10-exam-{A,B,C}.txt ← RHEL 10 group: 3 variants of 24 tasks
questions/rhcsa-objectives-24.txt  ← 24 tasks across the 10 RHCSA objective categories
questions/rhcsa10-mock.txt         ← RHCSA 10 mock exam (40 tasks)
questions/rhcsa-sample-30.txt      ← earlier demo set
assets/                            ← README screenshots
```

No bundlers, frameworks or server: plain HTML, CSS and JavaScript. Questions and progress live only in your browser.

## 📄 License

[MIT](LICENSE) © Ramazan-ryu
