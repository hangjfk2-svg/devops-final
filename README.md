# DevOps Final Project

Итоговая контрольная точка (КТ 4) дисциплины «DevOps»: Node.js-приложение,
упакованное в Docker, с CI/CD-пайплайном GitHub Actions, мониторингом
Prometheus + Grafana и автоматизацией развёртывания через Ansible.

## Приложение

| Маршрут       | Ответ                                                        |
|---------------|--------------------------------------------------------------|
| `GET /`       | `DevOps Final Project`                                       |
| `GET /health` | JSON `{ "status": "ok" }`                                    |
| `GET /metrics`| Метрики Prometheus (prom-client, collectDefaultMetrics + `http_requests_total`) |

## Быстрый старт

```bash
npm install       # зависимости
npm test          # тесты (Jest + Supertest)
npm run lint      # ESLint

docker compose up -d          # стек: app + prometheus + grafana
# app:        http://localhost:3000
# prometheus: http://localhost:9090
# grafana:    http://localhost:3001 (admin/admin)
```

## CI/CD

`.github/workflows/ci-cd.yml` — три job:

1. **lint** — ESLint, запускается на push и PR в `main` и `develop`;
2. **test** — зависит от lint, сервисный контейнер `postgres:16-alpine` с health check, Jest-тесты;
3. **build-and-push** — зависит от test, только push в `main`, публикация образа
   в `ghcr.io` с тегами `latest` и хэшем коммита (`sha-<hash>`).

Изменения попадают в `main` через pull request из `develop` с зелёными checks.

## Ansible

```bash
ansible-playbook ansible/deploy.yml
```

Плейбук на localhost: ставит Docker (если отсутствует), создаёт `/opt/devops-final`,
копирует туда `docker-compose.yml` и `prometheus.yml` и поднимает стек
`docker compose up -d`. Повторный запуск идемпотентен (0 changed).
