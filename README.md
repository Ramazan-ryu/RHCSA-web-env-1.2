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
| 💻 **Терминал в браузере** | Bash-подобная оболочка с виртуальной файловой системой RHEL 9: пайпы `\|`, перенаправления `>` `>>` `2>`, `&&` `\|\|` `;`, glob `*`, переменные `$HOME` `$?`, история ↑/↓, контекстное автодополнение **Tab** (Tab Tab — список вариантов; на телефоне — кнопки Tab ↑ ↓) |
| ✅ **Автопроверка** | После решения нажмите «Проверить»: тренажёр смотрит на *состояние системы* (пользователи, права, ACL, cron, службы, firewall и т. д.), а не на набранные команды |
| 📥 **Свои вопросы** | Вставьте текст или загрузите `.txt` / `.md` / `.json`. Формат дампов вроде `Question 1 of 111` / `SIMULATION -` распознаётся автоматически |
| 🧪 **Тесты и практика** | Вопросы с вариантами `A) B) C)` (один или несколько ответов) и практические задания в терминале |
| 🔁 **Чистая среда** | У каждого задания своя свежая система; через `SETUP:` можно заранее создать нужных пользователей и файлы |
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
| Планировщик | `crontab -e / -l / -r -u user` с проверкой синтаксиса |
| Прочее | `hostnamectl set-hostname`, `nano` / `vim` (окно редактора), `history`, `clear` |

> [!NOTE]
> Это **симулятор**, а не виртуальная машина. Разделы, LVM, swap, `nmcli`, ядро, SELinux, контейнеры и сетевые загрузки не эмулируются: тренажёр об этом предупреждает. Такие задания можно решить, сравнить с решением и отметить «Справился / Ошибся». Отрабатывать их стоит на настоящей VM (RHEL, Rocky Linux или AlmaLinux).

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
| `cron U "23 14 * * *" command` | задание cron |
| `pkg NAME` · `enabled SVC` · `active SVC` · `fw SERVICE` | пакеты, службы, firewall |
| `hostname NAME` · `maxdays U N` | прочее |

</details>

JSON тоже поддерживается:

```json
[{"question": "…", "options": ["…", "…"], "answer": "B", "solution": "…", "check": "dir /x", "setup": "…"}]
```

В [`questions/rhcsa-sample-30.txt`](questions/rhcsa-sample-30.txt) лежит готовый набор из 30 заданий в стиле RHCSA с решениями и проверками. Он же загружен в тренажёр по умолчанию.

## 🧱 Устройство

```
index.html                     ← всё приложение: UI, эмулятор оболочки, парсер, проверки
questions/rhcsa-sample-30.txt  ← пример набора вопросов
assets/                        ← скриншоты для README
```

Никаких сборщиков, фреймворков и сервера: чистые HTML, CSS и JavaScript. Вопросы и прогресс хранятся только в вашем браузере.

## 📄 Лицензия

[MIT](LICENSE) © Ramazan-ryu
