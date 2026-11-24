# Study Guide: Auth, APIs, REST, HTTP Status Codes, Linux, and Docker

Read this alongside the work you've already done. For each section, try things yourself (curl, browser dev tools, a terminal, a container) instead of only reading. At the end of each section there are self-check questions. If you can't answer one, that's your signal to dig deeper.

---

## 1. Authentication and Authorization: Key Concepts

### 1.1 The basics
- **Authentication (authn):** proving *who you are* (login).
- **Authorization (authz):** deciding *what you're allowed to do* (roles, permissions, ownership).
- A user can be authenticated but still not authorized (for example a normal user calling an admin endpoint).

### 1.2 Common approaches
| Approach | How it works | Typical trade-offs |
|----------|--------------|--------------------|
| Server-side sessions | Server stores the session; the client holds a session ID in a cookie | Easy to revoke; the server must keep state |
| Token-based (JWT) | Server issues a signed token; the client sends it on each request | Stateless; harder to revoke before expiry |
| OAuth 2.0 / OpenID Connect | Delegated login ("Sign in with Google") | More moving parts; avoids handling passwords yourself |
| API keys | Static secret identifying an app | Fine for server-to-server; not for end users |

### 1.3 JWT essentials
- A JWT has three parts: **header**, **payload (claims)**, **signature**, separated by dots.
- The payload is **encoded, not encrypted**. Anyone can read it, so never put secrets in it.
- The signature proves the token wasn't modified and was issued by someone holding the key.
- Common claims: `sub` (subject), `iat` (issued at), `exp` (expiry).
- Short-lived **access tokens** plus longer-lived **refresh tokens** is a common pattern.

### 1.4 Handling credentials
- Never store passwords in plain text. Learn the difference between **hashing**, **salting**, and **encryption**, and why slow, purpose-built password hashing algorithms are used.
- Never log passwords, tokens, or secrets.
- Keep secrets (signing keys, database passwords) out of source control, for example in environment variables.

### 1.5 Where the client keeps the token
- **Memory**, **localStorage**, and **HttpOnly cookies** each have different risks.
- Learn **XSS** (malicious script reading storage) and **CSRF** (a browser sending cookies automatically on a forged request), and how each storage choice changes exposure to them.

### 1.6 Other things to know
- **HTTPS** everywhere. Without it, credentials and tokens can be intercepted.
- **CORS:** a browser security rule about which origins can call your API. It is enforced by browsers, not by the server being "secure."
- **Rate limiting** and lockouts to slow down brute-force attacks.
- **Generic error messages** on login and password reset so attackers can't discover which accounts exist.
- **Password reset** designs need time-limited, single-use secrets and careful handling. Be able to explain *why* each protection exists.
- **Principle of least privilege:** give each user and service only the access it needs.
- The **OWASP Top 10** is a standard list of web security risks worth reading once.

### Self-check
1. What is the difference between authentication and authorization? Give an example of each from your project.
2. Why can anyone read a JWT's payload, and what does the signature actually protect?
3. What are the trade-offs between storing a token in memory vs. `localStorage` vs. an `HttpOnly` cookie?
4. Why do login errors avoid saying whether the email or the password was wrong?

---

## 2. APIs and HTTP Fundamentals

### 2.1 What is an API?
An API (Application Programming Interface) is a contract describing how one piece of software can talk to another. A **web API** exposes that contract over HTTP, usually exchanging JSON.

### 2.2 The HTTP request/response cycle
A request has:
- a **method** (`GET`, `POST`, ...)
- a **URL** (path and query parameters)
- **headers** (metadata such as `Content-Type`, `Authorization`, `Accept`)
- an optional **body**

A response has:
- a **status code**
- **headers**
- an optional **body**

Open your browser's **Network tab** and inspect real requests until this feels natural.

### 2.3 HTTP methods
| Method | Typical use | Safe? | Idempotent? |
|--------|-------------|-------|-------------|
| GET | Read a resource | Yes | Yes |
| POST | Create a resource / trigger an action | No | No |
| PUT | Replace a resource | No | Yes |
| PATCH | Partially update a resource | No | Not guaranteed |
| DELETE | Remove a resource | No | Yes |

- **Safe** means it doesn't change server state.
- **Idempotent** means repeating the same request has the same effect as sending it once.

### 2.4 Important headers
`Content-Type`, `Accept`, `Authorization`, `Cache-Control`, `Location`, `Origin` (CORS).

### 2.5 Try it
Use `curl` or a tool like Postman or Insomnia:

```bash
curl -i https://example.com/api/items
curl -i -X POST https://example.com/api/items \
  -H "Content-Type: application/json" \
  -d '{"title":"Example"}'
```

### Self-check
1. What is the difference between `PUT` and `PATCH`?
2. Why does idempotency matter when a client retries a failed request?
3. What does `Content-Type` tell the server?

---

## 3. RESTful API Design

### 3.1 Core ideas
REST is a set of design principles for web APIs:
- **Resources** are the nouns (`books`, `users`), identified by URLs.
- **HTTP methods** are the verbs that act on them.
- **Stateless:** each request carries everything needed to process it.
- **Uniform interface:** consistent conventions across the API.
- **Representations:** the client works with a representation (usually JSON) of a resource.

### 3.2 Designing URLs
- Use **plural nouns**, not verbs: `GET /books`, not `GET /getBooks`.
- Use **hierarchy** for relationships: `GET /authors/12/books`.
- Use **query parameters** for filtering, sorting, and pagination: `GET /books?genre=poetry&sort=title&page=2&size=20`.
- Keep naming consistent (casing, plurals).

Example of a conventional resource design:

| Action | Method and path |
|--------|-----------------|
| List books | `GET /api/books` |
| Get one book | `GET /api/books/{id}` |
| Create a book | `POST /api/books` |
| Replace a book | `PUT /api/books/{id}` |
| Update part of a book | `PATCH /api/books/{id}` |
| Delete a book | `DELETE /api/books/{id}` |

### 3.3 Good practices
- Return the **right status code** (see section 4).
- Use **DTOs** so you control exactly what data leaves your API.
- Use a **consistent error format**, for example:

```json
{
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "details": [{ "field": "email", "message": "must be a valid email" }]
}
```

- **Validate** all input on the server, even if the client validates too.
- **Paginate** list endpoints so they don't return thousands of records.
- **Version** your API (`/api/v1/...`) so you can evolve it without breaking clients.
- **Document** it (OpenAPI/Swagger is the standard way).
- Make sure `GET` requests never change data.

### Self-check
1. Why `POST /books`, not `POST /createBook`?
2. What does "stateless" mean, and how does authentication fit with it?
3. When would you choose pagination, and what could a response include to help the client?

---

## 4. HTTP Status Codes

Status codes are grouped by their first digit:

| Range | Meaning |
|-------|---------|
| 1xx | Informational |
| 2xx | Success |
| 3xx | Redirection |
| 4xx | **Client** error (the request is wrong) |
| 5xx | **Server** error (the server failed) |

### The ones you should know well
| Code | Name | When to use |
|------|------|-------------|
| 200 | OK | Successful request with a response body |
| 201 | Created | A resource was created (often with a `Location` header) |
| 204 | No Content | Success, nothing to return (for example after a delete) |
| 301 / 302 | Moved Permanently / Found | Redirects |
| 304 | Not Modified | Cached copy is still valid |
| 400 | Bad Request | Malformed request or failed validation |
| 401 | Unauthorized | Not authenticated (missing or invalid credentials) |
| 403 | Forbidden | Authenticated, but not allowed |
| 404 | Not Found | Resource doesn't exist |
| 405 | Method Not Allowed | Method isn't supported on this URL |
| 409 | Conflict | State conflict (for example a duplicate email) |
| 415 | Unsupported Media Type | Wrong `Content-Type` |
| 422 | Unprocessable Content | Well-formed but semantically invalid (some APIs use this for validation) |
| 429 | Too Many Requests | Rate limit hit |
| 500 | Internal Server Error | Unexpected server failure |
| 502 / 503 / 504 | Bad Gateway / Service Unavailable / Gateway Timeout | Upstream or availability problems |

### Things people mix up
- **401 vs. 403:** 401 means "I don't know who you are." 403 means "I know who you are, and you can't do this."
- **400 vs. 422 vs. 409:** bad syntax or validation vs. semantic problems vs. conflicts with current state.
- Never return `200` with an error hidden in the body.

### Self-check
1. A logged-in user tries to delete another user's book. Which status code, and why?
2. A user registers with an email that already exists. Which code?
3. Which status codes should a client retry, and which should it not?

---

## 5. Linux Command Line Essentials

You'll use these constantly with servers, Docker, and CI. Practice in a real terminal (Linux, macOS, or WSL on Windows). Use `man <command>` or `<command> --help` whenever you're unsure.

### 5.1 Navigation and files
```bash
pwd                      # where am I?
ls -la                   # list all files with details
cd /path/to/dir          # change directory (cd .. goes up, cd ~ goes home)
mkdir -p a/b/c           # create nested directories
touch file.txt           # create an empty file
cp src dest              # copy (cp -r for directories)
mv old new               # move or rename
rm file                  # delete (rm -r for directories; be careful)
```

### 5.2 Viewing and searching
```bash
cat file                 # print a file
less file                # scroll through a file (q to quit)
head -n 20 file          # first lines
tail -n 50 file          # last lines
tail -f app.log          # follow a log live
grep "error" file        # search for text (grep -r searches recursively, -i ignores case)
find . -name "*.java"    # find files by name
```

### 5.3 Pipes and redirection
```bash
ls | wc -l                       # pipe output of one command into another
cat app.log | grep ERROR | head  # chain commands
echo "hello" > file.txt          # overwrite a file
echo "more" >> file.txt          # append to a file
command 2> errors.txt            # redirect errors
```

### 5.4 Permissions and ownership
```bash
ls -l                    # shows permissions like -rwxr-xr--
chmod +x script.sh       # make a file executable
chmod 640 file           # numeric permissions
chown user:group file    # change owner
sudo <command>           # run as administrator (use carefully)
```
Learn how to read `rwx` for **user, group, other**.

### 5.5 Processes and system
```bash
ps aux                   # list processes
top                      # live process view (htop is nicer if installed)
kill <pid>               # stop a process (kill -9 forces it)
df -h                    # disk usage
du -sh dir               # size of a directory
free -h                  # memory usage
uname -a                 # system info
```

### 5.6 Networking
```bash
curl -i http://localhost:8080/api/health   # make HTTP requests
ping host                                  # check reachability
ss -tulpn                                  # which ports are listening (netstat on older systems)
lsof -i :8080                              # what is using port 8080
ssh user@host                              # connect to a remote machine
scp file user@host:/path                   # copy files over SSH
```

### 5.7 Environment and packages
```bash
export DB_USERNAME=myuser   # set an environment variable for this shell
echo $DB_USERNAME           # print it
env                         # list environment variables
which java                  # where is this program?
apt update && apt install <package>   # Debian/Ubuntu package manager
```

### 5.8 Shell scripting basics
```bash
#!/bin/bash
set -e                      # stop on the first error
echo "Building..."
./mvnw clean package
```

### Self-check
1. How would you find which process is using port 8080 and stop it?
2. What does `chmod 640 file` allow, and for whom?
3. How would you show only the lines containing `ERROR` from the last 200 lines of a log?
4. What is the difference between `>` and `>>`?

---

## 6. Docker

### 6.1 Why Docker?
Docker packages an application with everything it needs (runtime, libraries, configuration) so it runs the same way on your laptop, a teammate's machine, and a server. It solves "it works on my machine."

### 6.2 Key concepts
- **Image:** a read-only template (the packaged app and its dependencies).
- **Container:** a running instance of an image.
- **Dockerfile:** instructions for building an image.
- **Registry:** a place to store and share images (Docker Hub, GitHub Container Registry).
- **Volume:** persistent storage that outlives a container.
- **Network:** how containers talk to each other.
- Containers **share the host's kernel**, which makes them lighter than virtual machines.

### 6.3 Essential commands
```bash
docker --version
docker pull postgres:16              # download an image
docker run -d --name db \
  -e POSTGRES_PASSWORD=secret \
  -p 5432:5432 postgres:16           # run a container in the background
docker ps                            # running containers (-a for all)
docker logs -f db                    # view logs
docker exec -it db bash              # open a shell inside the container
docker stop db && docker rm db       # stop and remove it
docker images                        # list images
docker build -t my-app:1.0 .         # build an image from a Dockerfile
docker volume ls                     # list volumes
```
Understand what each flag does (`-d`, `-p host:container`, `-e`, `-v`, `--name`).

### 6.4 Writing a Dockerfile
Example idea for a Java app (learn what each line does and adapt it yourself):

```dockerfile
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY target/app.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Things to research:
- **Layers and caching:** why instruction order matters for build speed.
- **Multi-stage builds:** building in one image and running in a smaller one.
- **`.dockerignore`:** keeping `node_modules`, `target`, and secrets out of the build.

### 6.5 Docker Compose
Compose lets you define and run several containers together with one file. Example idea:

```yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: mydb
      POSTGRES_USER: ${DB_USERNAME}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    ports:
      - "5432:5432"
    volumes:
      - db-data:/var/lib/postgresql/data

volumes:
  db-data:
```

```bash
docker compose up -d
docker compose logs -f
docker compose down
```

### 6.6 Best practices
- One main process per container.
- Don't bake **secrets** into images. Pass them at runtime (environment variables, secrets managers).
- Use specific image tags, not just `latest`.
- Keep images small.
- Use volumes for data you need to keep (such as database files).
- Know that `localhost` inside a container means *that container*, not your machine. Containers in the same Compose file reach each other by **service name**.

### Self-check
1. What is the difference between an image and a container?
2. What happens to data inside a container when it's removed? How do volumes change that?
3. Why does order matter in a Dockerfile?
4. How does your backend container reach a database container in the same Compose file?

---

## 7. How to study this material

1. Skim a section, then do something hands-on (run the commands, call an API, break something on purpose).
2. Write short notes in your own words. Don't copy.
3. Answer the self-check questions out loud as if explaining to a teammate.
4. Keep a list of questions you can't answer and bring them to the next meeting.

## Suggested resources (look these up)
- MDN Web Docs: HTTP guides and status code reference
- OWASP Cheat Sheet Series: authentication, password storage, session management
- jwt.io: inspect and experiment with tokens
- Official Docker "Get started" documentation
- A Linux command line tutorial or the "Linux Journey" site
- The official Spring Security and Spring Boot reference documentation
