/*
  CONTENT FOR upaharbhadra.com
  ============================
  This is the only file you need to edit to update the website.

  ADD A NEW VIDEO TO A TOPIC (for example a second Git video):
    1. Copy one lesson block below (from { id: ... to the closing },).
    2. Change id (must be unique, like "git-day-12"), topic ("git"), day, title, youtube (the 11 characters
       after youtu.be/ in your video link), duration, thumb, and the notes.
    3. Put its thumbnail next to this file (for example thumb-day12.jpg) and its reel covers as reel-day12-1.jpg, reel-day12-2.jpg ...
    4. Save and upload. The lesson appears inside its topic folder, in the learning path and in "Latest lessons".

  ADD A NEW TOPIC (for example Terraform):
    Add a block to "topics" with a new id, then add lessons with topic: "that-id".

  A video that is not on YouTube yet: leave youtube: "" and the page shows "Video coming soon".
  A reel that is not on YouTube yet: leave its id: "".
  Icons you can use for a topic: plug, git-branch, zap, database, container, ship-wheel, terminal, sparkles, book-open.
*/
window.SITE = {
  name: "Upahar Bhadra",
  domain: "upaharbhadra.com",
  role: "Learning AI and cloud in public",
  intro: "I turn every class I take into a short lesson anyone can follow: plain words, everyday examples, and real demos you can run yourself.",
  location: "Bengaluru, India",
  photo: "upahar.jpg",
  links: {
    youtube: "https://www.youtube.com/channel/UCS93ekBLW9untr-MGN5BXmA",
    instagram: "https://www.instagram.com/upahar_bhadra_ai_learning/",
    facebook: "https://www.facebook.com/profile.php?id=61590494503417",
    linkedin: "https://www.linkedin.com/in/upahar-bhadra-ai-learning-1a4637416/"
  },
  about: [
    "I'm Upahar Bhadra, and I'm learning AI, machine learning and the cloud tools that real AI apps run on.",
    "After every class, I rebuild what I learned from scratch, run every command for real, and turn it into a lesson: a full video on YouTube, short reels, and the notes on this site. If someone without a technical background can follow it, I've explained it well.",
    "Everything here is free. Pick a topic, start with the first lesson, and try the practice task at the end."
  ],
  disclosure: "My videos are made with AI tools. The narration is an AI copy of my own voice.",

  topics: [
    { id: "api", name: "APIs", color: "#0284C7", icon: "plug",
      blurb: "How programs talk to each other: requests, responses, status codes and JSON." },
    { id: "git", name: "Git and GitHub", color: "#E8513A", icon: "git-branch",
      blurb: "Save points for your code, branches, merge conflicts and undoing mistakes." },
    { id: "fastapi", name: "FastAPI", color: "#059A8B", icon: "zap",
      blurb: "Build your own API in Python, with a database and a secure login." },
    { id: "mongodb", name: "MongoDB", color: "#13AA52", icon: "database",
      blurb: "A document database for AI and ML: CRUD, indexes, pipelines and vector search." },
    { id: "docker", name: "Docker", color: "#1D63ED", icon: "container",
      blurb: "Pack an app and everything it needs into one box that runs the same everywhere." },
    { id: "kubernetes", name: "Kubernetes", color: "#326CE5", icon: "ship-wheel",
      blurb: "Run many copies of your containers, heal crashes and share traffic, on a real cluster." }
  ],

  lessons: [
    {
      id: "api-day-1", topic: "api", day: 1,
      title: "What is an API?",
      youtube: "h9K1AecSjyw", duration: "5:54", thumb: "thumb-day1.jpg",
      summary: "An API is an agreed way for one program to ask another program for something. Your weather app doesn't measure the temperature itself: it asks a weather server through an API, and the answer comes back as data. By the end you call a real API yourself, in Python.",
      analogy: "A restaurant. You (the client) don't walk into the kitchen (the server). You tell the waiter (the API), and the waiter brings back your food. You only need the menu, which is the API's documentation.",
      points: [
        "API means Application Programming Interface: the rules for what you can ask, how to ask, and what you get back.",
        "A request has a base URL (which server), an endpoint (which service) and parameters (the details of your order).",
        "Methods say what you want to do: GET reads, POST creates, PUT or PATCH changes, DELETE removes.",
        "Status codes, by the first digit: 2 means it worked, 4 means a problem on your side (401 key missing or wrong, 404 not found, 429 too many requests), 5 means a problem on their side.",
        "Most APIs answer in JSON: labels and values written as text. In Python it becomes a dictionary.",
        "When a call fails, read the error message first. A latitude of 999 returned 400, with the reason.",
        "An API key is like a membership card. Keep it in an environment variable, never in your code or on GitHub.",
        "AI apps work the same way: your code sends a POST request with your prompt and key, the model runs on someone else's server, and JSON comes back."
      ],
      chapters: [["0:00","Your weather app asked another computer"],["0:22","What you will learn"],["0:40","What is an API? (the restaurant)"],["1:10","The simple definition"],["1:39","What you send: the request"],["2:18","Methods: GET, POST, PUT, DELETE"],["2:42","Status codes"],["3:17","JSON"],["3:47","Call it from Python"],["4:29","Break it on purpose"],["4:53","API keys"],["5:19","Why an AI series starts here"],["5:45","Recap and practice"]],
      code: [
        { label: "Install", text: "pip install requests" },
        { label: "Python: get the live temperature", text: "import requests\n\nurl = \"https://api.open-meteo.com/v1/forecast\"\nparams = {\n    \"latitude\": 12.97,\n    \"longitude\": 77.59,\n    \"current\": \"temperature_2m\",\n}\n\nresponse = requests.get(url, params=params, timeout=10)\nresponse.raise_for_status()\n\ndata = response.json()\nprint(data[\"current\"][\"temperature_2m\"])" }
      ],
      practice: "Change the latitude and longitude to your own city, and add wind speed to the request (current: \"temperature_2m,wind_speed_10m\"). Print both values.",
      shorts: [
        { id: "GqFTXYWGE-Q", title: "What is an API? Explained with a restaurant" },
        { id: "nurbyQ2CrYc", title: "API error? Just read the first digit" }
      ]
    },
    {
      id: "git-day-2", topic: "git", day: 2,
      title: "What is Git? From first commit to GitHub",
      youtube: "YLK5qXzbZ5c", duration: "5:34", thumb: "thumb-day2.jpg",
      summary: "Git keeps save points of your code, called commits, so you can see what changed and go back to any point. GitHub keeps your Git projects online, so a team can share and review them. This lesson goes from your first commit to your project on GitHub, and how to undo mistakes safely.",
      analogy: "Save points in a video game: save before a hard level, load it if you lose. And your phone's photos (Git, on your laptop) versus their cloud backup (GitHub, shared online).",
      points: [
        "A commit is a save point. It records what changed, who changed it, when, and why.",
        "Git is a tool on your laptop and works without internet. GitHub is a website that keeps your Git projects online. GitLab and Bitbucket do the same job.",
        "Your work moves through four places, like a parcel: working folder (your desk), git add to the staging area (the box), git commit to your local repository (sealed and labelled), git push to GitHub (the courier). git pull brings your teammates' work back.",
        "A branch is a pointer to a commit, not a copy of your files. git switch -c creates one. In teams, work is merged into main through a reviewed pull request.",
        "A merge conflict means two people changed the same line. Git shows both versions; you keep one or both, delete the marker lines, then add and commit.",
        "Keep secrets out of Git: put API keys in a .env file and add it to .gitignore. If a key ever reaches GitHub, treat it as leaked and make a new one.",
        "Undo the right way: git restore for changes not committed yet, git revert for a commit already pushed (adds an opposite commit), git reset only for commits not pushed yet. git stash puts half-done work aside."
      ],
      chapters: [["0:00","Your code broke. What changed?"],["0:23","What you will learn"],["0:47","Save points: what a commit is"],["1:13","Git vs GitHub"],["1:41","The four places your code moves"],["2:14","Your first commit, in the terminal"],["2:47","Branches"],["3:17","Merge conflicts"],["3:44","Put your project on GitHub"],["4:20","Undo a mistake: restore, revert, reset"],["4:51","Recap and practice"]],
      code: [
        { label: "Set up once", text: "git config --global user.name \"Your Name\"\ngit config --global user.email \"you@example.com\"" },
        { label: "Your first commit", text: "git init\ngit status\ngit add test.py\ngit commit -m \"Add hello world\"\ngit log --oneline" },
        { label: "Branches", text: "git switch -c feature-login\ngit merge feature-login" },
        { label: "Put it on GitHub", text: "git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git\ngit branch -M main\ngit push -u origin main" },
        { label: "Undo", text: "git restore FILE-NAME\ngit revert COMMIT-ID\ngit reset --soft HEAD~1\ngit stash\ngit stash pop" }
      ],
      practice: "Make a folder and commit two changes. Create a merge conflict on purpose and fix it. Then push the project to GitHub.",
      shorts: [
        { id: "DtLHgUccm8E", title: "Git vs GitHub: the difference in 30 seconds" },
        { id: "JdDMmeSZ3dI", title: "Made a mistake in Git? restore vs revert vs reset" }
      ]
    },
    {
      id: "fastapi-day-3", topic: "fastapi", day: 3,
      title: "FastAPI: database, Supabase and JWT login",
      youtube: "2Rao-0VT2ao", duration: "10:11", thumb: "thumb-day3.jpg",
      summary: "On Day 1 we called someone else's API. Here we build our own with FastAPI, step by step: first routes, then a database with SQLModel, then a free cloud database on Supabase, and finally a secure login with hashed passwords and JWT tokens. Every response in the video comes from a real, working app.",
      analogy: "An office building. The guard at the gate checks your ID card: that's authentication (who are you?). Your access card opens only certain rooms: that's authorization (what may you do?). A JWT is like a signed visitor badge with an expiry time.",
      points: [
        "FastAPI basics: routes, path and query parameters, Pydantic models, and automatic docs at /docs.",
        "Without a database, your API forgets everything on restart. SQLModel turns tables into Python classes; sessions come from Depends.",
        "Moving to Supabase (PostgreSQL in the cloud) changes one line: the DATABASE_URL in your .env file (use the Session pooler connection string).",
        "Authentication answers who you are; authorization answers what you may do. 401 means not logged in; 403 means logged in but not allowed.",
        "Never store passwords. Store a hash, made with pwdlib and Argon2.",
        "A JWT has a header, a payload and a signature, plus an expiry. Anyone can read the payload, so never put a password inside it.",
        "OAuth2PasswordBearer protects routes; an admin-only route checks the role inside the token."
      ],
      chapters: [["0:00","What we will build"],["0:20","The plan: 4 steps"],["0:40","What is FastAPI"],["1:16","Your first API"],["2:27","Add a database"],["3:50","Supabase in the cloud"],["5:17","Security basics"],["6:11","JWT tokens"],["6:57","JWT login in code"],["8:02","Live demo"],["8:29","The big picture"],["9:10","Common mistakes"],["9:34","Recap"]],
      code: [
        { label: "Install", text: "pip install \"fastapi[standard]\" sqlmodel \"psycopg[binary]\" pyjwt \"pwdlib[argon2]\"" },
        { label: "Run the app", text: "fastapi dev main.py" },
        { label: "Make a secret key", text: "python -c \"import secrets; print(secrets.token_hex(32))\"" }
      ],
      safety: [
        "Never commit your .env file. Add it to .gitignore.",
        "In Supabase, turn on Row Level Security for your tables.",
        "A JWT payload can be read by anyone. Never put a password inside it."
      ],
      practice: "Build the shop API from the video, add an /orders endpoint, and let only logged-in users place an order. Push it to GitHub without your .env file.",
      shorts: [
        { id: "re-_9kxGjI4", title: "A working API in 5 lines of Python" },
        { id: "4iuWME2fYMU", title: "Your API forgets everything on restart. Here is the fix." },
        { id: "ZJqBWd-AIOM", title: "Free cloud database for FastAPI: Supabase in 3 steps" },
        { id: "EJ2s6hxB26k", title: "What's inside a JWT? 401 vs 403 explained" }
      ]
    },
    {
      id: "mongodb-day-4", topic: "mongodb", day: 4,
      title: "MongoDB for AI and ML",
      youtube: "WF8AsC26sVw", duration: "10:44", thumb: "thumb-day4.jpg",
      summary: "MongoDB stores data as documents, like filled-in forms, instead of rows in a table. This lesson covers everything an AI and ML learner needs: CRUD, indexes, aggregation pipelines, PyMongo with pandas, vector search for RAG, and a free cloud database on MongoDB Atlas. Every output comes from a real database.",
      analogy: "Documents are filled-in forms, collections are folders, and a database is the cupboard. Searching without an index is like finding one word by reading the whole book page by page; an index is the book's index at the back.",
      points: [
        "SQL vs MongoDB: a row becomes a document, a table becomes a collection, a column becomes a field. Every document has an _id.",
        "CRUD in mongosh: insertOne and insertMany, find with filters and projections ($gt, $lt, $in), sort and limit, updateOne with $set, $inc and $push, deleteOne.",
        "Documents can hold lists and other documents; reach inside with dot notation, like customer.city.",
        "Indexes: a collection scan read 200,000 documents in 78 ms; after one createIndex, an index scan read 46 documents in under 1 ms.",
        "Aggregation pipelines work like an assembly line: $match, $group, $sort, $limit, $unwind and $lookup, each stage passing its result to the next. Great for ML features.",
        "PyMongo plus pandas: load documents into a DataFrame, then save predictions back.",
        "Vector search: embeddings place sentences on a map of meaning, so you can search by meaning, not words. This is the R in RAG.",
        "MongoDB Atlas gives you a free cloud cluster: create a database user, allow your IP, keep the connection string in .env."
      ],
      chapters: [["0:00","Search by meaning (demo)"],["0:21","The plan: 4 steps"],["0:43","What is MongoDB"],["2:13","Create: save data"],["3:06","Read: find data"],["4:11","Update and delete"],["4:46","Indexes: make it fast"],["5:34","Aggregation pipelines"],["6:28","Python and pandas"],["7:08","Vector search for AI"],["8:21","MongoDB Atlas"],["8:59","MongoDB or SQL?"],["9:38","Common mistakes"],["10:05","Recap"]],
      code: [
        { label: "mongosh", text: "mongosh\nuse chai_shop\ndb.reviews.insertOne({ name: \"Asha\", city: \"Bengaluru\", rating: 5 })\ndb.reviews.find({ city: \"Pune\" }, { name: 1, rating: 1, _id: 0 })\ndb.orders.createIndex({ \"customer.id\": 1 })" },
        { label: "Python", text: "pip install pymongo pandas python-dotenv" }
      ],
      safety: [
        "Keep your connection string in a .env file, and add .env to .gitignore.",
        "In Atlas, allow only your own IP address. Avoid 0.0.0.0/0 (access from anywhere).",
        "deleteMany({}) with an empty filter deletes every document."
      ],
      practice: "Create a free Atlas cluster, add 20 reviews, find the 5-star ones and load them into pandas.",
      shorts: [
        { id: "OVW0xUclgCE", title: "SQL vs MongoDB in 30 seconds" },
        { id: "LfjiPSY3Qyo", title: "One MongoDB index: 78 ms to under 1 ms" },
        { id: "KZtW44yuwyE", title: "MongoDB to pandas for machine learning" },
        { id: "Y8VwDanjv7E", title: "How AI apps search by meaning (vector search)" }
      ]
    },
    {
      id: "docker-day-5", topic: "docker", day: 5,
      title: "Docker for AI and ML",
      youtube: "F_5hD1MIGdE", duration: "15:52", thumb: "thumb-day5.jpg",
      summary: "Docker packs your app, the right Python and the exact library versions into one box that runs the same on every computer. We pack a real AI model (a handwritten digit reader) into an image, run it, keep its data with volumes, and run it next to MongoDB with Docker Compose.",
      analogy: "A shipping container: whatever is inside, every ship and truck in the world can carry it. And containers vs virtual machines are like flats in one building (sharing the foundation) vs separate houses.",
      points: [
        "The \"it works on my machine\" problem: a model saved with scikit-learn 1.10 crashed on a laptop with scikit-learn 1.3.",
        "Three words: an image is the packed box, a container is the image running, and a registry (like Docker Hub) is an app store for images.",
        "A 7-line Dockerfile is enough: FROM, WORKDIR, COPY, RUN, COPY, EXPOSE, CMD.",
        "Layers and the build cache: the first build took 59.3 s, a rebuild after a code change took 8.0 s. Copy requirements first.",
        ".dockerignore keeps .env, venv, datasets and .git out of the image.",
        "Ports: -p 8000:8000 connects your computer's port to the container's. Everyday commands: ps, logs, exec, stop, start, rm.",
        "Volumes keep data when a container is deleted, like a pen drive for your container.",
        "Docker Compose starts the API and MongoDB with one command; inside Compose, use the service name instead of localhost.",
        "For AI: GPUs with --gpus all and the NVIDIA Container Toolkit, keep images small, keep big model files outside the image, pin versions."
      ],
      chapters: [["0:00","Works on my machine? (demo)"],["0:24","The plan: 4 parts"],["0:45","Why Docker?"],["2:25","Containers vs virtual machines"],["3:34","Image, container, registry"],["4:19","Install and first run"],["5:22","Our AI app"],["6:16","Write a Dockerfile"],["7:46","Build the image"],["8:28","Run it: ports"],["9:16","Everyday commands"],["10:01","Volumes: keep your data"],["11:05","Settings and secrets"],["11:36","Docker Compose"],["12:39","Share and deploy"],["13:12","Docker for AI: GPUs and big models"],["14:24","Common mistakes"],["15:06","Recap"]],
      code: [
        { label: "The 7-line Dockerfile", text: "FROM python:3.13-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nEXPOSE 8000\nCMD [\"fastapi\", \"run\", \"main.py\", \"--port\", \"8000\"]" },
        { label: "Build and run", text: "docker build -t digit-reader:1.0 .\ndocker run -d -p 8000:8000 --name digits digit-reader:1.0\ndocker ps\ndocker logs digits\ndocker exec -it digits bash" },
        { label: "Volumes and Compose", text: "docker run -d --name db -v mongo-data:/data/db mongo:9.0\ndocker compose up -d\ndocker compose down" }
      ],
      safety: [
        "Never put API keys or passwords in a Dockerfile or an image. Pass them in with -e or --env-file.",
        "Add .env to .dockerignore and .gitignore.",
        "docker compose down -v also deletes the volume and its data."
      ],
      practice: "Change the model to n_estimators=50, rebuild it as digit-reader:1.1, and run both versions side by side on ports 8000 and 8001.",
      shorts: [
        { id: "YPqC-jslxQM", title: "It works on my machine? Docker fixes this" },
        { id: "hLQn35jMGDo", title: "Image, container, registry: Docker in 30 seconds" },
        { id: "Y9yfpgWs0EA", title: "Pack an AI model into Docker in 7 lines" },
        { id: "h9rLEfX4C1w", title: "Docker vs virtual machine: the difference" },
        { id: "N6WskbRV4HA", title: "Delete a container and your data is gone, unless..." },
        { id: "Y7Arx8GEf6I", title: "AI app + database with one command: Docker Compose" }
      ]
    },
    {
      id: "kubernetes-day-6", topic: "kubernetes", day: 6,
      title: "Kubernetes explained simply",
      youtube: "", duration: "10:03", thumb: "thumb-day6.jpg",
      summary: "One container can only serve so many people. Kubernetes runs copies of your containers on many machines, adds more when visitors grow, and replaces any that crash. This lesson explains how a cluster is organised, then builds a real one with 4 machines and runs a first app.",
      analogy: "A supermarket manager opens more counters when the queue grows, and sends someone else when a cashier goes home sick. Customers never notice. Inside, a cluster works like an office: a head office (the control plane) and many staff (worker nodes).",
      points: [
        "You describe what you want (\"keep 3 copies running\") and Kubernetes keeps it that way: scaling, self-healing and sharing visitors.",
        "A cluster is a control plane plus worker nodes. A node is one machine. A pod is a small shell holding one or more containers.",
        "Control plane: the API server is the reception desk, etcd is the record book, the scheduler picks a machine, the controller manager keeps promises.",
        "Each worker runs the kubelet (team lead), kube-proxy (network) and your pods.",
        "kind makes a real cluster inside Docker: 1 control plane and 3 workers came up in about 30 seconds.",
        "kubectl get nodes, get namespaces and get pods -A -o wide show the cluster, including Kubernetes' own parts (etcd, API server, scheduler, controller manager, kube-proxy, kindnet, CoreDNS).",
        "kubectl run starts a pod; describe shows which worker the scheduler picked; port-forward opens it on your laptop.",
        "A pod you start alone does not come back when deleted. Day 7 fixes this with a Deployment."
      ],
      chapters: [["0:00", "Too many visitors? (the problem)"],["0:23", "The plan: 4 parts"],["0:44", "Why one container is not enough"],["1:44", "What Kubernetes is"],["2:45", "Cluster, control plane and workers"],["3:46", "Worker nodes and pods"],["4:37", "Make a real cluster with kind"],["5:25", "Nodes and namespaces"],["6:10", "Kubernetes' own pods"],["7:05", "Run your first app"],["7:48", "Open it with port-forward"],["8:24", "Delete a pod: what happens?"],["8:50", "Common mistakes"],["9:18", "Recap and practice"]],
      code: [
        { label: "kind-config.yaml", text: "kind: Cluster\napiVersion: kind.x-k8s.io/v1alpha4\nnodes:\n  - role: control-plane\n  - role: worker\n  - role: worker\n  - role: worker" },
        { label: "Commands", text: "kind create cluster --name day6 --config kind-config.yaml\nkubectl get nodes -o wide\nkubectl get namespaces\nkubectl get pods -A -o wide\nkubectl run nginx-pod --image=nginx:alpine\nkubectl get pods -o wide\nkubectl describe pod nginx-pod\nkubectl port-forward pod/nginx-pod 5000:80\nkubectl delete pod nginx-pod" }
      ],
      practice: "Make a cluster with 3 workers, run a pod with a different image (httpd), open it with port-forward, then delete it.",
      shorts: [
        { id: "", title: "What is Kubernetes? The supermarket answer" },
        { id: "", title: "Kubernetes is built like an office" },
        { id: "", title: "Pod, node, cluster in 60 seconds" },
        { id: "", title: "Your first app on Kubernetes in 3 commands" }
      ]
    },
    {
      id: "kubernetes-day-7", topic: "kubernetes", day: 7,
      title: "Deployment, scaling and self-healing",
      youtube: "", duration: "8:38", thumb: "thumb-day7.jpg",
      summary: "Our own FastAPI app on Kubernetes, step by step. We run 3 copies with a Deployment, scale to 5, delete a pod on purpose and watch it come back, put a Service in front, prove the load sharing, and update the app without closing it.",
      analogy: "A call centre. Customers call one phone number (the Service), and many agents (pods) answer. If an agent goes home, the manager calls in a new one. A Deployment is a standing order: \"always keep 3 agents on the phones\".",
      points: [
        "Test the app alone in Docker first. Our app answers with its pod name, so you can see which copy replied.",
        "kind load docker-image copies your local image into every machine of the cluster.",
        "deployment.yaml: replicas is the promise, labels and the selector are name tags, imagePullPolicy: IfNotPresent uses the copy already on the machine.",
        "A readiness probe is a shop's \"open\" sign: no visitors until /health answers.",
        "Resources are like a hotel room: requests are reserved for you (50m CPU = 5% of one CPU), limits are the most you can take.",
        "kubectl scale took us from 3 to 5 copies in seconds; deleting a pod brought a new one back in about 2 seconds.",
        "A Service gives one fixed address for pods that come and go: selector app=fastapi, port 80 to targetPort 8000.",
        "port-forward is a testing tunnel that sticks to one pod. From inside the cluster, 10 requests reached 5 different pods.",
        "kubectl set image rolls out a new version a few pods at a time; kubectl rollout undo goes back."
      ],
      chapters: [["0:00", "A pod that comes back (preview)"],["0:19", "The plan"],["0:41", "What we are building"],["1:06", "Our app, tested in Docker"],["2:03", "A real cluster"],["2:21", "deployment.yaml: the promise"],["3:34", "Apply it: 3 copies"],["4:24", "Scaling to 5"],["4:47", "Self-healing, for real"],["5:19", "Service: one phone number"],["5:54", "The port-forward surprise"],["6:17", "Load sharing, proven"],["6:40", "Bonus: update without downtime"],["7:04", "What production uses"],["7:26", "Common mistakes"],["7:57", "Recap and practice"]],
      code: [
        { label: "Build and load", text: "docker build -t fastapi-k8s:v1 .\nkind create cluster --name day7 --config kind-config.yaml\nkind load docker-image fastapi-k8s:v1 --name day7" },
        { label: "Deploy, scale, heal", text: "kubectl apply -f deployment.yaml\nkubectl rollout status deployment/fastapi-deployment\nkubectl get pods -o wide\nkubectl scale deployment fastapi-deployment --replicas=5\nkubectl delete pod POD_NAME" },
        { label: "Service and load sharing", text: "kubectl apply -f service.yaml\nkubectl get services\nkubectl port-forward service/fastapi-service 5008:80\nkubectl run load-test --rm -i --restart=Never --image=curlimages/curl -- sh -c 'for i in 1 2 3 4 5 6 7 8 9 10; do curl -s fastapi-service; echo; done'" },
        { label: "Update and undo", text: "kubectl set image deployment/fastapi-deployment fastapi=fastapi-k8s:v2\nkubectl rollout undo deployment/fastapi-deployment" }
      ],
      practice: "Run 3 copies, scale to 4, delete one, and call the Service 10 times from a curl pod. Count how many different pods answered.",
      shorts: [
        { id: "", title: "I deleted a Kubernetes pod on purpose" },
        { id: "", title: "Kubernetes Deployment = a standing order" },
        { id: "", title: "Kubernetes Service: one number, many pods" },
        { id: "", title: "Load balancing broken? Check port-forward" }
      ]
    },
    {
      id: "kubernetes-day-8", topic: "kubernetes", day: 8,
      title: "A real project: APIs, databases and namespaces",
      youtube: "", duration: "8:22", thumb: "thumb-day8.jpg",
      summary: "A whole system on Kubernetes: an API gateway, a users API and an orders API, two Postgres databases, MongoDB for receipts, Redis, background workers and monitoring. 9 namespaces, 3 machines and 13 pods. Then we use it, scale one part, look inside MongoDB, and delete the database pod to see the data survive.",
      analogy: "A restaurant: a host at the door (the gateway), two counters (the APIs), record books (Postgres), a receipts drawer (MongoDB), a whiteboard staff sign every few seconds (Redis and the workers), and a manager reading it (monitoring).",
      points: [
        "One Docker image can do five jobs: a ROLE setting picks gateway, users or orders, and the worker and monitor run with a different command.",
        "A namespace is a label that keeps parts tidy. Scaling works per Deployment, in any namespace.",
        "Databases use a StatefulSet: a fixed name (postgres-0) and its own disk (a 1 GB PersistentVolumeClaim), like a named locker.",
        "Services find each other by name: service.namespace, like a phone extension (postgres.users-db).",
        "A real hiccup: two copies raced to create the same table, one crashed, and Kubernetes restarted it automatically.",
        "One order went through 4 pods in 4 namespaces, on both workers.",
        "We scaled only the users API from 2 to 5 and back; everything else stayed the same.",
        "Deleting mongo-0 brought back a pod with the same name, and the data was still there.",
        "Addresses starting with 172 belong to machines; addresses starting with 10 belong to pods. A street address vs flat numbers.",
        "In a company: managed Kubernetes (EKS, AKS, GKE), passwords in Secrets, often managed databases."
      ],
      chapters: [["0:00", "One app, 13 pods (preview)"],["0:19", "The plan"],["0:41", "The design: a restaurant"],["1:15", "The classroom cluster"],["1:53", "Nine namespaces"],["2:18", "Databases that remember (StatefulSets)"],["3:03", "APIs that find each other by name"],["3:41", "Everything running (and a real restart)"],["4:17", "Using the system"],["5:10", "Scaling one part"],["5:31", "Inside MongoDB"],["5:54", "Delete the database pod"],["6:18", "Logs"],["6:31", "172 vs 10 addresses"],["6:53", "In a real company"],["7:12", "Common mistakes"],["7:40", "Recap and practice"]],
      code: [
        { label: "Build the system", text: "kind create cluster --name classroom --config kind-config.yaml\ndocker build -t classroom-api:v1 .\nkind load docker-image classroom-api:v1 --name classroom\nkubectl apply -f k8s/01-namespaces.yaml\nkubectl apply -f k8s/02-databases.yaml\nkubectl apply -f k8s/03-apis.yaml\nkubectl apply -f k8s/04-worker-monitoring.yaml" },
        { label: "Look at it", text: "kubectl get pods -A -o wide\nkubectl get statefulsets -A\nkubectl get pvc -A\nkubectl port-forward -n gateway service/gateway 8000:80" },
        { label: "Scale, look inside, delete", text: "kubectl scale deployment users-api -n users --replicas=5\nkubectl exec -it -n documents mongo-0 -- mongosh\nkubectl delete pod mongo-0 -n documents\nkubectl logs -n worker deployment/worker --tail=4" }
      ],
      safety: [
        "The demo password in the files is only for the class. In real projects, put passwords in a Kubernetes Secret."
      ],
      practice: "Add a products API with its own database, scale it to 3, and call it through the gateway.",
      shorts: [
        { id: "", title: "A real system on Kubernetes, explained like a restaurant" },
        { id: "", title: "I deleted my database pod on Kubernetes" },
        { id: "", title: "How Kubernetes apps find each other" },
        { id: "", title: "Kubernetes: 172 vs 10 addresses, explained" }
      ]
    }
  ]
};
