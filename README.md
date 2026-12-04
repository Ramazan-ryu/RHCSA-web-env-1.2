<div align="center">

# 🐧 RHCSA Web Env 1.2

**Тренажёр для подготовки к практическому экзамену RHCSA (EX200) прямо в браузере.**
Загружаете свои вопросы, решаете их в эмуляторе терминала Red Hat, а тренажёр сам проверяет результат.

[![Open Live Demo](https://img.shields.io/badge/▶_Открыть_тренажёр-c8102e?style=for-the-badge)](https://ramazan-ryu.github.io/RHCSA-web-env-1.2/)
&nbsp;
![HTML](https://img.shields.io/badge/HTML%2FCSS%2FJS-single_file-151515?style=for-the-badge)
![No backend](https://img.shields.io/badge/backend-none-1c7c43?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-555?style=for-the-badge)

<img src="assets/screenshot.png" alt="Тренажёр: задание, автопроверка и терминал" width="900">

</div>

---

## ✨ Возможности

| | |
|---|---|
| 💻 **Терминал в браузере** | Bash-подобная оболочка с виртуальной файловой системой RHEL 10: пайпы `\|`, перенаправления `>` `>>` `2>`, `&&` `\|\|` `;`, glob `*`, переменные `$HOME` `$?`, история ↑/↓, контекстное автодополнение **Tab** (Tab Tab — список вариантов; на телефоне — кнопки Tab ↑ ↓) |
| ✅ **Автопроверка** | После решения нажмите «Проверить»: тренажёр смотрит на *состояние системы* (пользователи, права, ACL, cron, диски, LVM, swap, монтирование, SELinux, службы, firewall и т. д.), а не на набранные команды |
| 💡 **Разбор ошибок** | При провале проверки — конкретная подсказка под каждым ✗ («группа есть, но нет setgid-бита», «LV 190M, нужно 280–320M — забыли `-r`?»); опасные шаги выдают предупреждение «а вы уверены?»; действия пишутся в журнал — `journalctl`, `tail /var/log/messages` |
| 🌍 **Два языка** | Интерфейс переключается между русским и английским (селектор в шапке) |
| 📥 **Свои вопросы** | Вставьте текст или загрузите `.txt` / `.md` / `.json`. Формат дампов вроде `Question 1 of 111` / `SIMULATION -` распознаётся автоматически |
| 🧪 **Тесты и практика** | Вопросы с вариантами `A) B) C)` (один или несколько ответов) и практические задания в терминале |
| 🔁 **Чистая среда** | У каждого задания своя свежая система (диски `vda`/`vdb`/`vdc`, VG `rhel`); через `SETUP:` можно заранее создать нужных пользователей, файлы и разделы |
| 📊 **Прогресс** | Режимы «по порядку», «вперемешку», «только новые», «только ошибки». Прогресс хранится в `localStorage` |
| 📖 **Справка как на экзамене** | `man`, `man -k`, `apropos`, `<cmd> --help`, `help` |
| 🌗 **Светлая и тёмная тема** | Подстраивается под системную тему |

<details>
<summary><b>🖼 Тёмная тема</b></summary>
<br>
<img src="assets/screenshot-dark.png" alt="Тёмная тема" width="900">
</details>

## 🚀 Запуск

**Онлайн:** https://ramazan-ryu.github.io/RHCSA-web-env-1.2/

**Локально:** это один файл без зависимостей.

```bash
git clone https://github.com/Ramazan-ryu/RHCSA-web-env-1.2.git
cd RHCSA-web-env-1.2
xdg-open index.html      # или просто откройте файл в браузере
```

## 🛠 Что умеет эмулятор

| Область | Команды |
|---|---|
| Файлы и каталоги | `ls` `cd` `pwd` `mkdir -p` `rmdir` `touch` `cp -r/-a` `mv` `rm -rf` `ln -s` `stat` `tree` `file` |
| Права и ACL | `chmod` (числом и символами, `g+s`, `+t`) `chown` `chgrp` `umask` `setfacl` `getfacl` |
| Пользователи и группы | `useradd` `usermod -aG` `userdel -r` `groupadd` `groupdel` `groupmod` `gpasswd` `passwd --stdin` `chage` `id` `groups` `getent` |
| Текст | `cat` `echo` `grep` `head` `tail` `wc` `sort` `uniq` `cut` `tr` `tee` `find … -exec` |
| Пакеты и репозитории | `dnf`/`yum install`, `dnf config-manager --add-repo`, `dnf repolist`, `rpm -q`. Без настроенного `.repo` установка не сработает, как на реальной системе |
| Службы и сеть | `systemctl enable --now / start / status / is-enabled`, `firewall-cmd --permanent --add-service / --reload` |
| Планировщик | `crontab -e / -l / -r -u user` с проверкой синтаксиса, `at` / `atq` / `atrm` |
| Диски и разделы | `lsblk` `blkid` `df` `free` `parted` (в т. ч. `-s`) `fdisk` / `gdisk` (интерактивно) `partprobe` |
| LVM | `pvcreate` `pvs` `pvdisplay` `pvremove` `vgcreate -s` `vgextend` `vgs` `vgdisplay` `vgremove` `lvcreate -l/-L -n` `lvextend [-r]` `lvreduce` `lvresize` `lvs` `lvdisplay` `lvremove` |
| Файловые системы и swap | `mkfs.ext4` / `mkfs.xfs` / `mkfs.vfat` / `mkfs -t`, `mkswap` `swapon [-a/-s]` `swapoff`, `mount [-a/-t]` `umount` `findmnt`, `resize2fs` `xfs_growfs` `e2fsck`. `/etc/fstab` — источник правды: `mount -a` / `swapon -a` активируют записи и ругаются на ошибочную строку |
| SELinux и sudo | `getenforce` `setenforce 0/1`, `getsebool` `setsebool -P`, `visudo` / `sudoedit` (окно редактора) |
| Журнал | `journalctl -u/-xe/-b/-p`, `tail /var/log/messages` — видно, какая служба не поднялась или какое монтирование упало |
| Прочее | `hostnamectl set-hostname`, `nano` / `vim` (окно редактора), `history`, `clear` |

> [!NOTE]
> Это **симулятор**, а не виртуальная машина. Теперь эмулируются диски, разделы, LVM, swap, монтирование и `/etc/fstab`, а также режим SELinux, булевы значения и sudo-drop-in — эти задания проверяются автоматически. Пока **не** эмулируются: статическая сеть / `nmcli`, маршрутизация и `iptables`, обновление ядра и GRUB, LDAP / autofs / NIS, **сервер** NFS (экспорт), контейнеры, ключи SSH и файловые контексты SELinux (`semanage fcontext` / `restorecon`). Такие задания можно решить, сравнить с решением и отметить «Справился / Ошибся». Отрабатывать их стоит на настоящей VM (RHEL, Rocky Linux или AlmaLinux).

## 📝 Формат вопросов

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
Explanation: /etc/group — список групп и их членов.
```

* Вопрос начинается с `1.`, `12)`, `Question 5`, `Question 5 of 111` или `###`. Между вопросами можно ставить пустую строку или `---`.
* `SETUP:` — команды, которые выполняются до задания (необязательно).
* `ANSWER:` / `SOLUTION:` — решение; для тестов буквы `A`, `A, C`, или пометьте вариант звёздочкой `*`.
* `CHECK:` — проверки состояния через `;`. Без `CHECK` задание отмечается вручную.

<details>
<summary><b>📋 Все проверки CHECK</b></summary>

| Проверка | Что проверяет |
|---|---|
| `dir P` · `file P` · `exists P` · `nofile P` | каталог / файл существует или нет |
| `link P TARGET` | символическая ссылка |
| `perm P 2770` · `noexec P` · `othersread P` | права |
| `owner P user:group` (или `:group`) | владелец |
| `acl P u:natasha rw-` | ACL-запись |
| `contains P text` · `notcontains P text` · `anyfile DIR text` | содержимое файлов |
| `user U` · `nouser U` · `uid U N` · `shell U SH` · `home U DIR` · `password U` · `locked U` | пользователи |
| `group G` · `nogroup G` · `gid G N` · `ingroup U G` · `notingroup U G` · `primary U G` | группы |
| `cron U "23 14 * * *" command` · `atjob` | планировщик |
| `pkg NAME` · `enabled SVC` · `active SVC` · `fw SERVICE` · `repo [baseurl]` | пакеты, службы, firewall, репозитории |
| `pv DEV` · `vg NAME [pe MiB]` · `lv VG NAME` · `lvsize VG NAME MIN MAX` | LVM |
| `fs DEV TYPE` · `mounted TARGET [SRC]` · `fstab TARGET` · `swap MIN` | ФС, монтирование, swap |
| `selinux enforcing/permissive` · `sebool NAME on/off` · `target NAME` | SELinux, цель загрузки |
| `hostname NAME` · `maxdays U N` | прочее |

</details>

JSON тоже поддерживается:

```json
[{"question": "…", "options": ["…", "…"], "answer": "B", "solution": "…", "check": "dir /x", "setup": "…"}]
```

## 📚 Готовые наборы вопросов

| Файл | Что внутри |
|---|---|
| [`questions/rhcsa-ex200-current.txt`](questions/rhcsa-ex200-current.txt) | **24 задания по актуальным целям экзамена EX200** (RHEL 10), по всем темам: инструменты, работа с системой, локальные диски и LVM, файловые системы, развёртывание, сеть, пользователи и группы, безопасность. Все с автопроверкой. **Загружен по умолчанию.** |
| [`questions/rhcsa-exam-111.txt`](questions/rhcsa-exam-111.txt) | **Полная база из 111 заданий** с эталонными решениями (из практического экзамена). Автопроверка там, где симулятор умеет (31 задание); остальные — с показом решения и ручной отметкой. Загружается через «Загрузить вопросы». |
| **Группа RHEL 9** — [`rhcsa9-exam-A.txt`](questions/rhcsa9-exam-A.txt), [`-B`](questions/rhcsa9-exam-B.txt), [`-C`](questions/rhcsa9-exam-C.txt) | **3 варианта полного экзамена по 24 задания** для сдающих RHEL 9 EX200. По всем 10 целям, в порядке целей. Без Flatpak. По 22 задания с автопроверкой в каждом варианте. |
| **Группа RHEL 10** — [`rhcsa10-exam-A.txt`](questions/rhcsa10-exam-A.txt), [`-B`](questions/rhcsa10-exam-B.txt), [`-C`](questions/rhcsa10-exam-C.txt) | **3 варианта полного экзамена по 24 задания** для сдающих RHEL 10 EX200. То же, плюс задания RHEL 10: Flatpak и systemd-таймер (с ручной отметкой). |
| [`questions/rhcsa-objectives-24.txt`](questions/rhcsa-objectives-24.txt) | **24 задания, по одному–три на каждую из 10 официальных категорий целей RHCSA** (инструменты, ПО, сценарии, работа с системой, локальные диски, файловые системы, развёртывание, сеть, пользователи/группы, безопасность). 23 с автопроверкой, 1 (Flatpak) — с ручной отметкой. Загружается через «Загрузить вопросы». |
| [`questions/rhcsa10-mock.txt`](questions/rhcsa10-mock.txt) | **40 заданий из свежего пробного экзамена RHCSA 10** (сеть/hostname, репозитории DNF, SELinux-порт, пользователи и группы, cron, chrony, grep/find, tar, umask, sudo, ACL, ссылки, swap, LVM, at, systemd-таймер). 38 с автопроверкой, 2 — с ручной отметкой. Загружается через «Загрузить вопросы». |
| [`questions/rhcsa-sample-30.txt`](questions/rhcsa-sample-30.txt) | Прежний демонабор из 30 заданий. |

## 🧱 Устройство

```
index.html                         ← всё приложение: UI, эмулятор оболочки, парсер, проверки
questions/rhcsa-ex200-current.txt  ← набор по умолчанию (24 задания, актуальные цели)
questions/rhcsa-exam-111.txt       ← полная база из 111 заданий
questions/rhcsa9-exam-{A,B,C}.txt  ← группа RHEL 9: 3 варианта по 24 задания
questions/rhcsa10-exam-{A,B,C}.txt ← группа RHEL 10: 3 варианта по 24 задания
questions/rhcsa-objectives-24.txt  ← 24 задания по 10 категориям целей RHCSA
questions/rhcsa10-mock.txt         ← пробный экзамен RHCSA 10 (40 заданий)
questions/rhcsa-sample-30.txt      ← прежний демонабор
assets/                            ← скриншоты для README
```

Никаких сборщиков, фреймворков и сервера: чистые HTML, CSS и JavaScript. Вопросы и прогресс хранятся только в вашем браузере.

## 📄 Лицензия

[MIT](LICENSE) © Ramazan-ryu
