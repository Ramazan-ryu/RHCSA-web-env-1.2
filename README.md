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
| 🎯 **Exam practice** | Pick **RHCSA 9** or **RHCSA 10**, then a variant (**A–E**, and **F** for RHCSA 10 — a real-world mock exam; Random, which avoids the last one you did; or **🔀 Mixed** — a new exam every time, drawn from all variants plus the fitting tasks of four more question files). Study mode (hints and solutions) or exam mode (an adjustable countdown; hints/solutions hidden until you finish). A results screen shows a learning score and which objectives to review. Attempts resume after a reload. The two tracks really differ: RHCSA 9 adds **containers (rootless podman + systemd)**, **MBR partitions** and **SELinux troubleshooting**; RHCSA 10 has **Flatpak** and **systemd timers** (see the comparison below) |
| 💻 **Terminal in the browser** | A Bash-like shell over a virtual RHEL 10 filesystem: pipes `\|`, redirects `>` `>>` `2>`, `&&` `\|\|` `;`, globs `*`, `~`, variables (`$HOME`, `$?`, your own `NAME=value`, `export`, `unset`), command substitution `$(…)` and `` `…` ``, arithmetic `$((…))`, history ↑/↓, context-aware **Tab** completion (Tab Tab — list of options; on phones — Tab ↑ ↓ buttons) |
| ✅ **Auto-grading** | After you solve a task, press "Check": the trainer inspects the *system state* (users, permissions, ACLs, cron, disks, LVM, swap, mounts, SELinux, services, firewall, etc.), not the commands you typed |
| 💡 **Error feedback** | When a check fails you get a specific hint under each ✗ ("group exists, but the setgid bit is missing", "LV is 190M, expected 280–320M — did you forget `-r`?"); risky steps raise an "are you sure?" warning; actions are logged — `journalctl`, `tail /var/log/messages` |
| 🌍 **Five languages** | The interface switches between English (default), Russian, Turkish, Azerbaijani and German (selector in the header) |
| 📥 **Your own questions** | Paste text or load a `.txt` / `.md` / `.json` file. Dump formats like `Question 1 of 111` / `SIMULATION -` are recognized automatically |
| 🧪 **Quizzes and practice** | Multiple-choice questions `A) B) C)` (single or multiple answers) and hands-on terminal tasks |
| 🔁 **Clean environment** | Every task gets its own fresh system (disks `vda`/`vdb`/`vdc`, VG `rhel`); `SETUP:` can pre-create the users, files and partitions a task needs |
| 📊 **Progress** | Modes "in order", "shuffled", "new only", "mistakes only". Progress is stored in `localStorage` |
| 💾 **Per-question save** | Every terminal task keeps its own system and terminal: move to another question and back, or reload the page, and your work is still there. Saving is automatic (after each command and when you leave a task); the **💾 Save** button saves immediately and shows "Saved ✓ HH:MM". **Start over** / **Reset environment** clears the saved work for that task |
| 📖 **Exam-like help** | `man`, `man -k`, `apropos`, `<cmd> --help`, `help`; file-format pages too: `man systemd.service`, `man systemd.timer`, `man systemd.unit`, `man systemd.time`, `man pwquality.conf`, `man login.defs`, `man sudoers`, `man logger`, `man logrotate`; containers and SELinux troubleshooting: `man podman`, `man podman-run`, `man podman-build`, `man Containerfile`, `man podman-generate-systemd`, `man podman-systemd.unit`, `man skopeo`, `man loginctl`, `man ausearch`, `man sealert`, `man curl` |
| 🌗 **Light and dark theme** | The ◐ button in the top bar switches Auto (follows the system) → Light → Dark; the choice is remembered. The terminal and the file editor switch with it |
| 💬 **Feedback** | At the bottom of the start screen: comments, ideas and opinions via [giscus](https://giscus.app), stored in this repository's [GitHub Discussions](https://github.com/Ramazan-ryu/RHCSA-web-env-1.2/discussions) (public; posting needs a GitHub sign-in). The widget loads only after you press **Show comments**, so the trainer itself still works offline. It follows the trainer's theme and language |
| 🏆 **Leaderboard** | Optional, no login: a student types a name once and the start screen shows who has solved how many different tasks. Only the name and that number are sent, to the owner's Google Sheet (see [Leaderboard setup](#-leaderboard-setup)); answers and progress stay in each browser |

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

## 🎯 Exam practice mode

<img src="assets/screenshot-home.png" alt="Start screen: RHCSA 9 and RHCSA 10" width="900">

The start screen offers two tracks and a set of session settings:

1. **Choose a version** — **RHCSA 9** or **RHCSA 10** (two cards).
2. **Choose a variant** — **🔀 Mixed**, **A, B, C, D or E** (RHCSA 10 also has **F**), or **Random**. Each
   version has **5 full variants** — **27 tasks** each for RHCSA 9, **24–25 tasks** each for
   RHCSA 10 — balanced across the objective groups of that version; they
   differ in the actual tasks and wording, not just order. RHCSA 10 additionally includes
   **variant F**, a real-world mock exam of 21 tasks. Random avoids the variant you did last.
   **Mixed** builds a new exam every time (see below).
3. **Settings:**
   - **Study** (hints + model solutions available) or **Exam** (hints, solutions and per-check
     breakdowns stay hidden until you finish — you just get pass/fail while you work).
   - **Shuffle tasks** on/off (random order *within* the objective sequence).
   - **Show hints and solutions** on/off (study mode).
   - **Timer** on/off with an **adjustable duration** (exam mode). When it runs out the attempt
     is submitted automatically.
   - **Resume** an unfinished attempt, and a **recent-attempts** history, both kept in
     `localStorage` — a page reload does not lose your attempt, and the timer keeps counting.

During an attempt the header shows the version, variant, progress and (in exam mode) the
countdown. Each task card shows its objective, a difficulty tag and an estimated time, plus
**Hint**, **Next unsolved**, and study-mode **category / difficulty filters**. The **results**
screen shows a per-objective breakdown and the topics worth reviewing.

### 🔀 Mixed exam

**Mixed** draws a fresh set of tasks every time you start or retry. The pool for a version holds:

- every auto-checked task from that version's variants;
- auto-checked tasks from four extra files that fit that version's exam:
  [`rhcsa-ex200-current.txt`](questions/rhcsa-ex200-current.txt),
  [`rhcsa-objectives-24.txt`](questions/rhcsa-objectives-24.txt),
  [`rhcsa-sample-30.txt`](questions/rhcsa-sample-30.txt) and
  [`rhcsa-exam-111.txt`](questions/rhcsa-exam-111.txt).

That is 191 tasks for RHCSA 9 and 191 for RHCSA 10.

A mix has the length and objective balance of a real variant: a full variant is picked as a
template, and for every objective the same number of tasks is drawn at random from the pool.
That gives **27 tasks for RHCSA 9** (always including 2 container tasks) and **24–25 for
RHCSA 10**.

- **Tasks taken from the extra files.** A task is used only if the trainer can check it
  automatically. Duplicates that check the same end state are dropped, keeping the
  best-worded copy. Each task is tagged with its objective.
- **Version rules.** The extras follow the same split as the variants:
  - **set-GID collaboration directories** are used only in RHCSA 9 (5 tasks);
  - **Flatpak** is used only in RHCSA 10 (1 task);
  - everything else is shared.
  Containers (RHCSA 9) come only from the variants.
- **Left out:**
  - multiple-choice and self-check items;
  - the RHEL 6/7-era tasks in `rhcsa-exam-111.txt` (LDAP clients with `authconfig`, kernel updates with GRUB legacy, `iptables` and the like);
  - `rhcsa-sample-30.txt` #1 (asks for a full network setup but checks only the hostname);
  - `rhcsa-sample-30.txt` #10 (needs a file downloaded from a web server).

A mixed attempt behaves like any other: study or exam mode, timer, resume after reload,
results and history (shown as "Mix").

> [!IMPORTANT]
> **About the score and the objectives.** The percentage on the results screen is a **learning
> score for your own practice — it is not an official Red Hat exam result**, and the trainer does
> not reproduce the real exam's grading or pass mark. The exam objectives here are taken from
> Red Hat's [official EX200 objectives page](https://www.redhat.com/training/courses/ex200/examobjective),
> which currently describes **one exam, based on RHEL 10** (ten objective groups; Flatpak is a
> RHEL-10 item; there is no "containers" group). Red Hat no longer publishes a separate RHEL 9
> objectives page, so the **"RHCSA 9" track follows the previous RHEL 9 objectives as published
> by third parties** (not an official current Red Hat list): the shared objectives plus
> containers (rootless podman, systemd user services), MBR partitions and diagnosing SELinux
> policy violations, minus the RHEL-10-only items (Flatpak, the systemd-timer emphasis). Verify the current objectives on Red Hat's page before relying on any
> version split. The timer default and the widely-reported ~3-hour length are **not** official
> figures published as objectives.

### RHCSA 9 vs RHCSA 10 in this trainer

The start screen has the same table (in all five languages).

| Topic | RHCSA 9 | RHCSA 10 |
|---|---|---|
| Containers: `podman`, images, rootless, `systemctl --user`, `loginctl enable-linger` | ✔ 2 tasks per variant (build an image from a Containerfile; a rootless service container — `podman generate systemd --new`, or a Quadlet `.container` file in variant E) | — not an objective |
| Flatpak (remotes and apps) | — | ✔ |
| Partitions | ✔ MBR (`msdos`) and GPT — the swap task uses an MBR disk | GPT |
| Troubleshooting SELinux denials (`/var/log/audit/audit.log`, `ausearch`, `sealert`) | ✔ 1 task per variant (httpd on a non-standard port, or a mislabelled web page) | contexts, ports and booleans |
| systemd timers | cron and at | ✔ timers + cron and at |
| set-GID directories for collaboration | ✔ | — (replaced by a permission-diagnosis task) |
| Tasks per variant | 27 | 24–25 (F: 21) |

The RHCSA 10 column follows Red Hat's official objectives page; the RHCSA 9 column follows the
previous (RHEL 9) objectives as published by third parties — see the note above.

## 🏆 Leaderboard setup

The leaderboard keeps its data in **your own Google Sheet**: a small Apps Script turns the sheet into a web endpoint. Students need no account and no password. They type a name once, and that browser's number of solved tasks is sent after each correct check. Nothing is sent until a name is entered, and **Remove me** deletes the row.

1. Create a Google Sheet, then open **Extensions → Apps Script**.
2. Replace the code with [`rating/apps-script.gs`](rating/apps-script.gs) and save.
3. **Deploy → New deployment →** type **Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Press **Deploy**, allow access, and copy the **Web app URL** (`https://script.google.com/macros/s/…/exec`).
4. Put that URL into `const RATING_URL=''` in `index.html`. While it is empty, the leaderboard stays hidden.

The sheet **Rating** (`id | name | solved | updated`) is created on first use. You can rename or delete rows by hand. To hide a name for good, list it on a sheet named **Banned** (column A).

> [!NOTE]
> Tasks are checked in the student's browser, so a determined student could send a fake count. That is fine for a friendly class leaderboard, but don't use it for grades.

## 🛠 What the emulator can do

| Area | Commands |
|---|---|
| Files and directories | `ls` `cd` `pwd` `mkdir -p` `rmdir` `touch` `cp -r/-a` `mv` `rm -rf` `ln -s` `stat` `tree` `file` |
| Permissions and ACLs | `chmod` (numeric and symbolic, `g+s`, `+t`) `chown` `chgrp` `umask` `setfacl` `getfacl` |
| Users and groups | `useradd` `usermod -aG` `userdel -r` `groupadd` `groupdel` `groupmod` `gpasswd` `passwd --stdin` `chage` `id` `groups` `getent` |
| Text | `cat` `echo` `grep` `head` `tail` `wc` `sort` `uniq` `cut` `tr` `tee` `find … -exec` |
| Packages and repositories | `dnf`/`yum install`, `dnf config-manager --add-repo`, `dnf repolist`, `rpm -q`. Without a configured `.repo`, installation fails — just like on a real system |
| Services, timers and network | `systemctl enable --now / start / status / is-enabled / cat / daemon-reload / list-timers / list-unit-files`, unit files in `/etc/systemd/system` (your own `.service` + `.timer`, with real errors for a missing `[Timer]`, `[Install]` or script) and real templates in `/usr/lib/systemd/system` (`systemctl cat logrotate.timer`); `firewall-cmd --permanent --add-service / --reload` |
| Scheduler and logging | `crontab -e / -l / -r -u user` with syntax checking, `at` / `atq` / `atrm`, `logger [-t TAG] [-p PRI]` (shows up in `journalctl -t TAG` and `/var/log/messages`) |
| Disks and partitions | `lsblk` `blkid` (`-s UUID -o value`, `-o export`/`device`, `-U UUID`, `-L LABEL`) `df` `free` `parted` (including `-s`) `fdisk` / `gdisk` (interactive) `partprobe` |
| LVM | `pvcreate` `pvs` `pvdisplay` `pvremove` `vgcreate -s` `vgextend` `vgs` `vgdisplay` `vgremove` `lvcreate -l/-L -n` `lvextend [-r]` `lvreduce` `lvresize` `lvs` `lvdisplay` `lvremove` |
| Filesystems and swap | `mkfs.ext4` / `mkfs.xfs` / `mkfs.vfat` / `mkfs -t` (labels: `-L`, vfat `-n`), `e2label` `xfs_admin -l/-L`, `mkswap` `swapon [-a/-s]` `swapoff`, `mount [-a/-t]` `umount` `findmnt`, `resize2fs` `xfs_growfs` `e2fsck`. `/etc/fstab` is the source of truth: `mount -a` / `swapon -a` activate entries (by device, `UUID=` or `LABEL=`) and complain about a bad line — so `echo "UUID=$(blkid -s UUID -o value /dev/vdb1) /mnt/data xfs defaults 0 0" >> /etc/fstab` works as on a real system. `findmnt`, `mount` and `df` show the device as the source |
| SELinux | `getenforce` `setenforce 0/1` `sestatus`, `getsebool` `setsebool -P`, `semanage fcontext -a/-d/-l`, `semanage port -a/-d/-m/-l`, `semanage boolean`, `restorecon -Rv`, `chcon`, `matchpathcon`, `ls -Z` |
| Passwords and account defaults | `passwd USER` asks for the new password twice (hidden) and applies `/etc/security/pwquality.conf` (`minlen`, `enforce_for_root`); `passwd --stdin` works piped or typed; `useradd` uses `UID_MIN` / `PASS_MAX_DAYS` from `/etc/login.defs`; `useradd -e` / `chage -E` set the expiry date |
| Users switching and sudo | `su` / `su - USER` / `exit` (a non-root user is asked for the target user's password), `sudo` (honours `/etc/sudoers` and `/etc/sudoers.d`, skipping drop-ins with a `.` in the name), `sudo -i`, `sudo -l`, `runuser`, `visudo` / `visudo -f FILE` (refuses to save a syntax error; new drop-ins get mode 0440), `visudo -c`, `sudoedit` (editor window). Non-root users get "Permission denied" for admin commands |
| Flatpak | `flatpak remote-add [--user] [--if-not-exists]`, `remotes`, `remote-delete`, `install [--user] [-y]`, `list`, `uninstall`, `search`, `info` — with an offline catalog of common apps (Flatseal, GNOME apps, Firefox, GIMP, VLC, …) |
| Journal | `journalctl -u/-xe/-b/-p`, `tail /var/log/messages` — shows which service failed to start or which mount failed |
| Containers (RHCSA 9) | `dnf install container-tools`, then per user (rootless, each user has their own store): `podman search / pull / images / run [-d --name -p -v DIR:CDIR:Z -e --rm --replace] / ps [-a] / logs / exec / stop / start / rm / rmi / tag / inspect --format / port / build -t` (a real `Containerfile` parser: `FROM RUN COPY ENV EXPOSE USER WORKDIR CMD`), `podman login` (the lab registry `registry.lab.example.com` needs `admin` / `redhat321`), `podman generate systemd --name --new --files`, `skopeo inspect / list-tags / copy`. Realistic errors: rootless ports < 1024, port already in use, missing volume directory, name in use, image needs login, a database image without its required `-e` variables (`podman logs` explains) |
| systemd user services | `ssh USER@localhost` (password prompt; a real login session), `systemctl --user daemon-reload / enable --now / start / status / is-enabled / cat`, user units in `~/.config/systemd/user`, **Quadlet** `~/.config/containers/systemd/NAME.container` → generated `NAME.service`, `loginctl enable-linger / show-user / list-users`. After `su -` the user bus is missing and `systemctl --user` fails exactly like on RHEL |
| SELinux troubleshooting and web | `httpd` refuses to start on a port that is not `http_port_t` (AH00072 in `journalctl`), files with a wrong label get **403**: both write AVC records to `/var/log/audit/audit.log` and a setroubleshoot line to the journal; `ausearch -m AVC [-ts recent] [-c httpd]`, `sealert -a /var/log/audit/audit.log` / `sealert -l ID` with the `semanage port` / `restorecon` suggestions; `curl [-I -s -o -w -f]` against httpd or a published container port (a container volume without `:Z` is denied too) |
| Default `/etc` | ~140 files and symlinks modelled on a fresh RHEL server, with the real default contents (trimmed): `ssh/sshd_config` + `sshd_config.d/*` (mode 600), `ssh_config.d`, `selinux/config` (+ the `sysconfig/selinux` link), `selinux/semanage.conf`, `crontab`, `anacrontab`, `cron.d/0hourly`, `cron.deny`, `at.deny`, `dnf/dnf.conf` (+ `yum.conf` link), `sudo.conf`, `security/{access,faillock,pwhistory,time,pam_env}.conf`, `security/limits.d`, `pam.d/{su,sudo,sshd,login,crond,other,postlogin,runuser}`, `authselect/` with the `nsswitch.conf` / `password-auth` links, `default/{grub,useradd}`, `sysconfig/{sshd,chronyd,crond,atd,firewalld,network,kernel}`, `firewalld/firewalld.conf`, `NetworkManager/NetworkManager.conf`, `containers/policy.json`, `audit/auditd.conf` + `rules.d`, `rsyslog.conf`, `logrotate.d/*`, `tuned/`, `lvm/lvm.conf`, `profile`, `bashrc`, `profile.d`, `skel` dotfiles, `services`, `protocols`, `resolv.conf`, `locale.conf`, `vconsole.conf`, `os-release` → `../usr/lib/os-release`, … **Live files** follow the simulated state: `gshadow`, `subuid` / `subgid` (new users get `100000 + n·65536`), `firewalld/zones/public.xml` (permanent services and ports), `NetworkManager/system-connections/eth0.nmconnection` (after `nmcli con mod`) and `selinux/targeted/contexts/files/file_contexts.local` (after `semanage fcontext -a`) |
| Default `/usr` | The vendor side of the configuration, owned by packages (copy a file to `/etc` before changing it): `lib/systemd/system` targets (`multi-user`, `graphical`, `rescue`, `emergency`, `runlevel0–6` links, `default.target → graphical.target`), `tmp.mount`, `firewalld` / `NetworkManager` / `rescue` / `emergency` units, `system-preset/*.preset`; `lib/systemd/{journald,logind,system,user}.conf` (RHEL 10 ships these defaults under `/usr`, so `/etc/systemd/journald.conf` does not exist until you create it); `lib/tuned/profiles/*/tuned.conf` (14 profiles) + `recommend.d`; `lib/firewalld/{services,zones}/*.xml`; `lib/sysctl.d`, `lib/tmpfiles.d`, `lib/sysusers.d`, `lib/udev/rules.d`; `lib/modules/<kernel>`; `share/zoneinfo/<Region>/<City>` for common zones (for `ln -sf … /etc/localtime`) + `zone.tab`; `share/man/manN/*.gz` for every man page the simulator knows; `share/vim/vim91`, `share/nano`, `share/containers/{containers,storage,mounts}.conf`, `share/doc/{chrony,sudo,autofs}` examples. Auto-saves store unchanged default files by reference, so the extra files do not grow saved progress |
| Live `/dev` | Built like devtmpfs + udev on a KVM guest: block devices follow the simulated disks — `vda`, `vdb`, `vdc`, every partition (`vdb1` …), `dm-N` for each LV, `/dev/mapper/VG-LV` and `/dev/VG/LV` links, `/dev/block/MAJ:MIN`, and `/dev/disk/by-uuid` (formatted filesystems and swap), `by-label`, `by-path`, `by-id` (`dm-name-*`, `dm-uuid-LVM-*`, `lvm-pv-uuid-*`). They appear as soon as `parted`/`fdisk`, `mkfs`, `pvcreate` or `lvcreate` create them. Fixed nodes: `null`, `zero`, `random`, `urandom`, `tty0–63`, `ttyS0–3`, `vcs*`, `console`, `ptmx`, `pts/`, `shm/`, `mapper/control`, `fuse`, `net/tun`, `char/MAJ:MIN`, `fd`/`stdin`/`stdout`/`stderr` links … `ls -l` shows `b`/`c` and `major, minor`, `ls -Z` the device types (`fixed_disk_device_t`, `null_device_t`, `tty_device_t` …), `find /dev -type b`, `file` works; writing to a device is discarded. No optical drive (`sr0`) is simulated. `/dev` is rebuilt on restore rather than saved |
| Default `/var` and `/run` | The RHEL layout: `account`, `adm`, `cache` (`dnf`, `ldconfig`, `man` …), `crash`, `db/sudo`, `empty`, `ftp`, `games`, `kerberos`, `lib` (`rpm`, `dnf`, `systemd`, `chrony`, `NetworkManager`, `logrotate` …), `local`, `log`, `nis`, `opt`, `preserve`, `spool` (`anacron`, `at`, `cron`, `cups`, `mail` …), `tmp` with `systemd-private-*` dirs, `yp`, and the links `/var/run → ../run`, `/var/lock → ../run/lock`, `/var/mail → spool/mail`. `/var/log` has `messages`, `secure`, `cron`, `maillog`, `spooler`, `boot.log`, the `dnf*` logs, `lastlog`/`wtmp`/`btmp` (`root:utmp`), `anaconda/`, `audit/`, `chrony/`, `tuned/` and last week's rotated copies, with timestamps from the current boot. Messages are routed as rsyslog does: `useradd`/`passwd`/`sshd`/`sudo` … go to `secure`, `crond`/`crontab` to `cron`, the rest to `messages`; `journalctl` still sees everything. `useradd` creates `/var/spool/mail/USER` (`USER:mail 0660`). `/run` holds the PID files, `systemd/` (`journal` sockets, `seats`, `sessions`, `users`, `transient`), `udev/`, `NetworkManager/`, `lock/`, `user/0`, `log/journal/MACHINE-ID`, sockets (`s`) and the `initctl` FIFO (`p`) for `ls -l`, `find -type s` and `file`. SELinux labels follow the policy (`auditd_log_t`, `wtmp_t`, `mail_spool_t`, `rpm_var_lib_t`, `var_run_t`, `user_tmp_t` …). The journal stays volatile: there is no `/var/log/journal` until you create it. Groups `mail` (12) and `utmp` (22) are added. |
| Full directory tree | Besides the files with real contents, the tree holds every name from a real RHEL 10 VM's `/etc` (complete), `/var` and `/run` (complete) and `/usr` (the parts that were captured: `/usr/share` from `mime` to `zsh`, `/usr/lib` from `python3.12` to `udev`) as empty files, directories, symlinks, sockets and FIFOs — about 2,250 directories and 18,000 files, so `tree /`, `ls -R`, `find /etc -name '*.conf'` look like a real system. `/bin`, `/sbin`, `/lib`, `/lib64` are symlinks into `/usr`; `/afs`, `/media`, `/sys` exist. `/boot` has the kernel, initramfs, rescue image, `grub2/grub.cfg`, `grubenv` and BLS entries in `loader/entries`. `/proc` has live `swaps`, `partitions`, `mounts`, `cmdline`, `version`, `filesystems`. Auto-saves store only what you changed: untouched entries are rebuilt on restore, and deleted ones stay deleted. Not included: the install DVD that was mounted under `/run/media`, and anything named after the VM's desktop user |
| Misc | `hostnamectl set-hostname`, `nano` / `vim` (editor window), `history`, `clear`; `ls` prints one name per line when piped or redirected (`ls /etc \| wc -l`) or with `-1` |

> [!NOTE]
> This is a **simulator**, not a virtual machine. Disks, partitions, LVM, swap, mounting and `/etc/fstab` are emulated, along with SELinux mode and booleans, sudo drop-ins, firewalld (permanent + runtime), cron/at, the system hostname, and a **basic static-IPv4 profile** via `nmcli con mod` (address / gateway / DNS / method) — those tasks are graded automatically. **Only partly or not** emulated: the full NetworkManager, IPv6, routing and `iptables`; kernel upgrade and GRUB; autofs, LDAP / NIS and the NFS **server** (exports); and SSH key auth (shown as **self-check** tasks). SELinux file contexts, port labels and Flatpak (system and `--user`) are emulated and graded automatically; the context policy covers the common RHCSA paths, not the full targeted policy. Containers are **not** in the current (RHEL 10) EX200 objectives; they are part of the RHCSA 9 track and emulated per user (rootless podman, images, Containerfile builds, systemd user units, Quadlet, linger) — not a real container runtime. Self-check tasks can be solved in the terminal, compared against the model solution, and marked "Solved / Wrong" by hand; practice the rest on a real VM (RHEL, Rocky Linux or AlmaLinux).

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
| `contains P text` · `notcontains P text` · `anyfile DIR text` | file contents (extra spaces, tabs and spaces around `=` are tolerated) |
| `user U` · `nouser U` · `uid U N` · `shell U SH` · `home U DIR` · `password U` · `locked U` | users |
| `group G` · `nogroup G` · `gid G N` · `ingroup U G` · `notingroup U G` · `primary U G` | groups |
| `cron U "23 14 * * *" command` · `atjob` | scheduler |
| `pkg NAME` · `enabled SVC` · `active SVC` · `fw SERVICE` · `repo [baseurl]` | packages, services, firewall, repositories |
| `pv DEV` · `vg NAME [pe MiB]` · `lv VG NAME` · `lvsize VG NAME MIN MAX` | LVM |
| `fs DEV TYPE` · `mounted TARGET [SRC]` · `fstab TARGET` · `swap MIN` | filesystems, mounting, swap |
| `selinux enforcing/permissive` · `sebool NAME on/off` · `target NAME` | SELinux, boot target |
| `seport 89 http_port_t [tcp]` · `fcrule P TYPE` · `secontext P TYPE` | SELinux port label, persistent fcontext rule, applied file context |
| `flatpakremote NAME [system\|user [U]]` · `noflatpakremote …` · `flatpakapp ID [system\|user [U]]` | Flatpak remotes and apps |
| `cimage USER IMAGE[:TAG]` · `container USER NAME [IMAGE]` · `cport USER NAME HOST:CTR` · `cvolume USER NAME HOSTDIR:CTRDIR` · `cenv USER NAME KEY=VALUE` | a user's image; a running container (from that image), its published port, bind mount and environment |
| `userunit USER UNIT` · `linger USER` | a systemd user unit is enabled (or generated by Quadlet with `[Install]`) and active; lingering is on |
| `disklabel DISK msdos\|gpt` · `httpok URL [TEXT]` | the partition table type; the URL answers 200 (with TEXT) — through the simulated httpd / container web servers, SELinux included |
| `sudoer andrea nopasswd` · `sudoer %group` | sudo rights from `/etc/sudoers` or any drop-in (any editing method) |
| `conf /etc/login.defs UID_MIN 8500` · `conf /etc/security/pwquality.conf minlen 16` | a config value (spaces, tabs or `=`; commented lines and `FILE.d/*.conf` drop-ins handled) |
| `hostname NAME` · `maxdays U N` · `expires U 2026-12-31` | misc |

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
| **RHEL 9 group** — `rhcsa9-exam-`[`A`](questions/rhcsa9-exam-A.txt) [`B`](questions/rhcsa9-exam-B.txt) [`C`](questions/rhcsa9-exam-C.txt) [`D`](questions/rhcsa9-exam-D.txt) [`E`](questions/rhcsa9-exam-E.txt) | **5 full-exam variants of 27 tasks each** for RHEL 9 candidates. All 10 shared objectives in objective order plus the RHEL 9 items: a swap task on an **MBR** disk, an **SELinux troubleshooting** task (httpd on port 82 / 8999 / 85, or a mislabelled page) and **two container tasks** (build an image from a Containerfile; a rootless service container with systemd and linger — Quadlet in variant E). Per-task difficulty/time/hint. No Flatpak. All 27 auto-graded. **Built into the exam-practice mode** (also loadable as files). |
| **RHEL 10 group** — `rhcsa10-exam-`[`A`](questions/rhcsa10-exam-A.txt) [`B`](questions/rhcsa10-exam-B.txt) [`C`](questions/rhcsa10-exam-C.txt) [`D`](questions/rhcsa10-exam-D.txt) [`E`](questions/rhcsa10-exam-E.txt) [`F`](questions/rhcsa10-exam-F.txt) | **Variants A–E: 5 full-exam variants of 24–25 tasks each** for RHEL 10 candidates — all 10 objectives, plus RHEL 10 tasks (Flatpak and a systemd timer in every variant; A has a permission-diagnosis task instead of set-GID); the two self-check tasks per variant are marked by hand, the other 22–23 auto-graded. **Variant F is a real-world mock exam of 21 tasks** (hostname/static IP, repos, ACLs, cron, web on a non-standard port, LVM, swap, autofs, systemd timer, sudo and more): **17 tasks auto-graded (58 checks), 4 self-check** (boot-time root-password reset, Flatpak, tuned, and the setuid-by-size `find`). **Built into the exam-practice mode.** |
| [`questions/rhcsa-objectives-24.txt`](questions/rhcsa-objectives-24.txt) | **24 tasks, one to three per each of the 10 official RHCSA objective categories** (tools, software, scripts, operating the system, local storage, filesystems, deployment, networking, users/groups, security). 23 auto-graded, 1 (Flatpak) marked by hand. Loaded via "Load questions". |
| [`questions/rhcsa10-mock.txt`](questions/rhcsa10-mock.txt) | **40 tasks from a recent RHCSA 10 mock exam** (networking/hostname, DNF repositories, SELinux port, users and groups, cron, chrony, grep/find, tar, umask, sudo, ACL, links, swap, LVM, at, systemd timer). 38 auto-graded, 2 marked by hand. Loaded via "Load questions". |
| [`questions/rhcsa-sample-30.txt`](questions/rhcsa-sample-30.txt) | The earlier 30-task demo set. |

## 🧱 Layout

```
index.html                            ← the whole app: UI, shell emulator, parser, checks,
                                         exam-practice mode, and the built-in exam banks
questions/rhcsa-ex200-current.txt     ← default free-study set (24 tasks, current objectives)
questions/rhcsa-exam-111.txt          ← full bank of 111 tasks
questions/rhcsa9-exam-{A,B,C,D,E}.txt  ← RHEL 9 group: 5 variants of 27 tasks
questions/rhcsa10-exam-{A,B,C,D,E}.txt ← RHEL 10 group: 5 variants of 24–25 tasks
questions/rhcsa10-exam-F.txt           ← RHEL 10 real-world mock exam (21 tasks)
questions/rhcsa-objectives-24.txt     ← 24 tasks across the 10 RHCSA objective categories
questions/rhcsa10-mock.txt            ← RHCSA 10 mock exam (40 tasks)
questions/rhcsa-sample-30.txt         ← earlier demo set
assets/                               ← README screenshots
rating/apps-script.gs                 ← leaderboard backend for a Google Sheet (optional)
```

The eleven exam variants are also **embedded in `index.html`** so the exam-practice mode works
offline with no server; the `questions/*.txt` files are the readable source, kept in sync.

No bundlers, frameworks or server: plain HTML, CSS and JavaScript. Questions and progress live only in your browser.

## 📄 License

[MIT](LICENSE) © Ramazan-ryu
