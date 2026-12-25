# Employee Management System — Three-tier Node.js project

## Architecture
- Presentation tier: Nginx serves the HTML/CSS/JavaScript frontend.
- Application tier: Node.js + Express REST API (routes, controllers, services).
- Data tier: PostgreSQL with a persistent Docker volume.

## Run locally with Docker
1. Install Docker Desktop / Docker Engine with the Compose plugin.
2. Copy `.env.example` to `.env` and set a strong `POSTGRES_PASSWORD`.
3. Run `docker compose up -d --build`.
4. Open http://localhost.
5. Check API health at http://localhost/api/health.

## Deploy to AWS EC2 with GitHub Actions
1. Launch Ubuntu 24.04 EC2. Allow inbound TCP 22 from your own IP and TCP 80 from the internet. Do not expose port 5432.
2. SSH to EC2 and install Docker Engine + Compose plugin using Docker's official Ubuntu installation instructions: https://docs.docker.com/engine/install/ubuntu/ . Add the Ubuntu user to the docker group: `sudo usermod -aG docker ubuntu`, then log out and reconnect.
3. Create a dedicated deployment key pair on your local machine: `ssh-keygen -t ed25519 -C github-actions-ec2 -f github-ec2-deploy`. Do not overwrite your EC2 login key.
4. Add the contents of `github-ec2-deploy.pub` to `/home/ubuntu/.ssh/authorized_keys` on EC2. Set permissions: `chmod 700 ~/.ssh && chmod 600 ~/.ssh/authorized_keys`.
5. Test from your local machine: `ssh -i github-ec2-deploy ubuntu@YOUR_EC2_PUBLIC_IP`. The private key `github-ec2-deploy` goes into GitHub Secrets; never commit it.
6. Push this project to a GitHub repository on branch `main`.
7. In GitHub, open Settings → Secrets and variables → Actions → New repository secret. Add:
   - `EC2_HOST`: EC2 public IPv4 address (or DNS name)
   - `EC2_USER`: `ubuntu`
   - `EC2_SSH_KEY`: entire private key file contents (`github-ec2-deploy`)
   - `POSTGRES_PASSWORD`: a long random password; avoid quotes and single quotes for this starter workflow
8. Push a commit to `main` or manually run Actions → Build and deploy to EC2 → Run workflow.
9. Open `http://YOUR_EC2_PUBLIC_IP`.

## Useful commands on EC2
- `cd ~/employee-management-3tier`
- `docker compose ps`
- `docker compose logs -f`
- `docker compose logs -f api`
- `docker compose restart`
- `docker compose down` (keeps the named database volume)

## API
- `GET /api/health`
- `GET /api/employees`
- `POST /api/employees` JSON: `{ "name": "Asha Sharma", "email": "asha@example.com", "department": "Engineering" }`
- `PUT /api/employees/:id` with the same JSON fields
- `DELETE /api/employees/:id`

The workflow transfers the checked-out source to EC2 over SSH and builds the Docker images on EC2. The repository should be private or public as you prefer; this transfer approach does not require EC2 to clone the repository. Keep `.env` and SSH private keys out of Git.
