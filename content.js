/*
  CONTENT FOR upaharbhadra.com  (the only file you need to edit)
  ===================================================================
  topics  : the folders on the site. Each lesson belongs to one topic.
  lessons : the sub-topics, in learning order.
     status "live"  = video is on YouTube (put its 11-character id in "youtube")
     status "ready" = video is made but not posted yet (shows "Video coming soon")
     status "soon"  = lesson is planned; the page shows what it will cover
     "part" (like 4b) is only for YouTube and Instagram titles. The website never shows it.
  To add a lesson: copy a lesson block, give it a new id and the right topic, and save.
*/
window.SITE = {
 "name": "Upahar Bhadra",
 "brand": "Upahar Bhadra · AI Learning",
 "domain": "upaharbhadra.com",
 "tagline": "Learning AI and Cloud, one class at a time",
 "intro": "This is my learning space. Every class I attend becomes a simple lesson, with a video, short reels and clear notes, sorted by topic so anyone can learn along with me, free.",
 "location": "Bengaluru, India",
 "photo": "upahar.jpg",
 "links": {
  "youtube": "https://www.youtube.com/@UpaharBhaddraAILearning",
  "instagram": "https://www.instagram.com/upahar_bhadra_ai_learning/",
  "facebook": "https://www.facebook.com/profile.php?id=61590494503417",
  "linkedin": "https://www.linkedin.com/in/upahar-bhadra-ai-learning-1a4637416/"
 },
 "about": [
  "I'm Upahar Bhadra from Bengaluru. I'm learning AI, machine learning and the cloud tools that real AI products run on, and I'm learning in public.",
  "After each class I rebuild what I learned, run every command myself and explain it in plain words. If someone without a technical background can follow it, I know I've understood it.",
  "Everything here is free and sorted by topic. Pick a topic, open a sub-topic, watch, read the notes and try the practice task."
 ],
 "disclosure": "Made with AI tools. The narration is an AI copy of my own voice.",
 "stages": [
  {
   "id": "build",
   "name": "Build apps",
   "text": "Talk to APIs, save your work, build a backend, store data."
  },
  {
   "id": "ship",
   "name": "Ship and scale",
   "text": "Package, run, automate and design systems that grow."
  },
  {
   "id": "smart",
   "name": "Make AI smart",
   "text": "Give AI your knowledge and teach it new skills."
  },
  {
   "id": "acts",
   "name": "AI that acts",
   "text": "Agents, tools and assistants that do real work."
  },
  {
   "id": "projects",
   "name": "Real projects",
   "text": "Put it all together the way companies do."
  }
 ],
 "topics": [
  {
   "id": "api",
   "name": "APIs",
   "icon": "plug",
   "stage": "build",
   "blurb": "How programs talk to each other: requests, responses, status codes and JSON."
  },
  {
   "id": "git",
   "name": "Git and GitHub",
   "icon": "git-branch",
   "stage": "build",
   "blurb": "Save every version of your work, undo mistakes and share code safely."
  },
  {
   "id": "fastapi",
   "name": "FastAPI",
   "icon": "zap",
   "stage": "build",
   "blurb": "Build your own API in Python, connect a database and add secure login."
  },
  {
   "id": "databases",
   "name": "Databases",
   "icon": "database",
   "stage": "build",
   "blurb": "Where apps keep their data: documents in MongoDB and connections in graph databases."
  },
  {
   "id": "docker",
   "name": "Docker",
   "icon": "container",
   "stage": "ship",
   "blurb": "Pack an app with everything it needs so it runs the same on every computer."
  },
  {
   "id": "kubernetes",
   "name": "Kubernetes",
   "icon": "ship-wheel",
   "stage": "ship",
   "blurb": "Run many copies of your app, heal crashes on its own and handle more visitors."
  },
  {
   "id": "terraform",
   "name": "Terraform",
   "icon": "layers",
   "stage": "ship",
   "blurb": "Write your servers and networks as code, and build the same setup again in minutes."
  },
  {
   "id": "cloud",
   "name": "Cloud (AWS)",
   "icon": "cloud",
   "stage": "ship",
   "blurb": "The cloud services real AI products run on, and how the big three clouds compare."
  },
  {
   "id": "system-design",
   "name": "System Design",
   "icon": "network",
   "stage": "ship",
   "blurb": "Plan apps that stay fast and reliable as they grow from 100 users to millions."
  },
  {
   "id": "rag",
   "name": "RAG and Vector Databases",
   "icon": "library-big",
   "stage": "smart",
   "blurb": "Let AI answer from your own documents: embeddings, chunking, retrieval and testing."
  },
  {
   "id": "fine-tuning",
   "name": "Fine-tuning and Training",
   "icon": "brain-circuit",
   "stage": "smart",
   "blurb": "Teach a model new skills on a GPU, then measure honestly how good it is."
  },
  {
   "id": "agents",
   "name": "Agentic AI",
   "icon": "bot",
   "stage": "acts",
   "blurb": "AI that doesn't just talk but takes actions, with tools, memory and guardrails."
  },
  {
   "id": "mcp",
   "name": "MCP",
   "icon": "cable",
   "stage": "acts",
   "blurb": "A standard plug that connects AI apps to your tools and data."
  },
  {
   "id": "ai-tools",
   "name": "AI Tools",
   "icon": "wand-sparkles",
   "stage": "acts",
   "blurb": "Get real work done with ChatGPT, Claude and Claude Code."
  },
  {
   "id": "projects",
   "name": "Real-World Projects",
   "icon": "briefcase-business",
   "stage": "projects",
   "blurb": "How complete AI projects are scoped, designed and documented, start to finish."
  }
 ],
 "lessons": [
  {
   "id": "apis-explained",
   "topic": "api",
   "title": "What is an API?",
   "youtube": "h9K1AecSjyw",
   "duration": "5:54",
   "summary": "An API is an agreed way for one program to ask another program for something. Your weather app doesn't measure the temperature itself: it asks a weather server through an API, and the answer comes back as data. By the end you call a real API yourself, in Python.",
   "analogy": "A restaurant. You (the client) don't walk into the kitchen (the server). You tell the waiter (the API), and the waiter brings back your food. You only need the menu, which is the API's documentation.",
   "points": [
    "API means Application Programming Interface: the rules for what you can ask, how to ask, and what you get back.",
    "A request has a base URL (which server), an endpoint (which service) and parameters (the details of your order).",
    "Methods say what you want to do: GET reads, POST creates, PUT or PATCH changes, DELETE removes.",
    "Status codes, by the first digit: 2 means it worked, 4 means a problem on your side (401 key missing or wrong, 404 not found, 429 too many requests), 5 means a problem on their side.",
    "Most APIs answer in JSON: labels and values written as text. In Python it becomes a dictionary.",
    "When a call fails, read the error message first. A latitude of 999 returned 400, with the reason.",
    "An API key is like a membership card. Keep it in an environment variable, never in your code or on GitHub.",
    "AI apps work the same way: your code sends a POST request with your prompt and key, the model runs on someone else's server, and JSON comes back."
   ],
   "chapters": [
    [
     "0:00",
     "Your weather app asked another computer"
    ],
    [
     "0:22",
     "What you will learn"
    ],
    [
     "0:40",
     "What is an API? (the restaurant)"
    ],
    [
     "1:10",
     "The simple definition"
    ],
    [
     "1:39",
     "What you send: the request"
    ],
    [
     "2:18",
     "Methods: GET, POST, PUT, DELETE"
    ],
    [
     "2:42",
     "Status codes"
    ],
    [
     "3:17",
     "JSON"
    ],
    [
     "3:47",
     "Call it from Python"
    ],
    [
     "4:29",
     "Break it on purpose"
    ],
    [
     "4:53",
     "API keys"
    ],
    [
     "5:19",
     "Why an AI series starts here"
    ],
    [
     "5:45",
     "Recap and practice"
    ]
   ],
   "code": [
    {
     "label": "Install",
     "text": "pip install requests"
    },
    {
     "label": "Python: get the live temperature",
     "text": "import requests\n\nurl = \"https://api.open-meteo.com/v1/forecast\"\nparams = {\n    \"latitude\": 12.97,\n    \"longitude\": 77.59,\n    \"current\": \"temperature_2m\",\n}\n\nresponse = requests.get(url, params=params, timeout=10)\nresponse.raise_for_status()\n\ndata = response.json()\nprint(data[\"current\"][\"temperature_2m\"])"
    }
   ],
   "practice": "Change the latitude and longitude to your own city, and add wind speed to the request (current: \"temperature_2m,wind_speed_10m\"). Print both values.",
   "shorts": [
    {
     "id": "GqFTXYWGE-Q",
     "title": "What is an API? Explained with a restaurant"
    },
    {
     "id": "nurbyQ2CrYc",
     "title": "API error? Just read the first digit"
    }
   ],
   "part": "1",
   "status": "live"
  },
  {
   "id": "git-and-github",
   "topic": "git",
   "title": "What is Git? From first commit to GitHub",
   "youtube": "YLK5qXzbZ5c",
   "duration": "5:34",
   "summary": "Git keeps save points of your code, called commits, so you can see what changed and go back to any point. GitHub keeps your Git projects online, so a team can share and review them. This lesson goes from your first commit to your project on GitHub, and how to undo mistakes safely.",
   "analogy": "Save points in a video game: save before a hard level, load it if you lose. And your phone's photos (Git, on your laptop) versus their cloud backup (GitHub, shared online).",
   "points": [
    "A commit is a save point. It records what changed, who changed it, when, and why.",
    "Git is a tool on your laptop and works without internet. GitHub is a website that keeps your Git projects online. GitLab and Bitbucket do the same job.",
    "Your work moves through four places, like a parcel: working folder (your desk), git add to the staging area (the box), git commit to your local repository (sealed and labelled), git push to GitHub (the courier). git pull brings your teammates' work back.",
    "A branch is a pointer to a commit, not a copy of your files. git switch -c creates one. In teams, work is merged into main through a reviewed pull request.",
    "A merge conflict means two people changed the same line. Git shows both versions; you keep one or both, delete the marker lines, then add and commit.",
    "Keep secrets out of Git: put API keys in a .env file and add it to .gitignore. If a key ever reaches GitHub, treat it as leaked and make a new one.",
    "Undo the right way: git restore for changes not committed yet, git revert for a commit already pushed (adds an opposite commit), git reset only for commits not pushed yet. git stash puts half-done work aside."
   ],
   "chapters": [
    [
     "0:00",
     "Your code broke. What changed?"
    ],
    [
     "0:23",
     "What you will learn"
    ],
    [
     "0:47",
     "Save points: what a commit is"
    ],
    [
     "1:13",
     "Git vs GitHub"
    ],
    [
     "1:41",
     "The four places your code moves"
    ],
    [
     "2:14",
     "Your first commit, in the terminal"
    ],
    [
     "2:47",
     "Branches"
    ],
    [
     "3:17",
     "Merge conflicts"
    ],
    [
     "3:44",
     "Put your project on GitHub"
    ],
    [
     "4:20",
     "Undo a mistake: restore, revert, reset"
    ],
    [
     "4:51",
     "Recap and practice"
    ]
   ],
   "code": [
    {
     "label": "Set up once",
     "text": "git config --global user.name \"Your Name\"\ngit config --global user.email \"you@example.com\""
    },
    {
     "label": "Your first commit",
     "text": "git init\ngit status\ngit add test.py\ngit commit -m \"Add hello world\"\ngit log --oneline"
    },
    {
     "label": "Branches",
     "text": "git switch -c feature-login\ngit merge feature-login"
    },
    {
     "label": "Put it on GitHub",
     "text": "git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git\ngit branch -M main\ngit push -u origin main"
    },
    {
     "label": "Undo",
     "text": "git restore FILE-NAME\ngit revert COMMIT-ID\ngit reset --soft HEAD~1\ngit stash\ngit stash pop"
    }
   ],
   "practice": "Make a folder and commit two changes. Create a merge conflict on purpose and fix it. Then push the project to GitHub.",
   "shorts": [
    {
     "id": "DtLHgUccm8E",
     "title": "Git vs GitHub: the difference in 30 seconds"
    },
    {
     "id": "JdDMmeSZ3dI",
     "title": "Made a mistake in Git? restore vs revert vs reset"
    }
   ],
   "part": "2",
   "status": "live"
  },
  {
   "id": "fastapi-database-jwt",
   "topic": "fastapi",
   "title": "FastAPI: database, Supabase and JWT login",
   "youtube": "2Rao-0VT2ao",
   "duration": "10:11",
   "summary": "In the APIs lesson we called someone else's API. Here we build our own with FastAPI, step by step: first routes, then a database with SQLModel, then a free cloud database on Supabase, and finally a secure login with hashed passwords and JWT tokens. Every response in the video comes from a real, working app.",
   "analogy": "An office building. The guard at the gate checks your ID card: that's authentication (who are you?). Your access card opens only certain rooms: that's authorization (what may you do?). A JWT is like a signed visitor badge with an expiry time.",
   "points": [
    "FastAPI basics: routes, path and query parameters, Pydantic models, and automatic docs at /docs.",
    "Without a database, your API forgets everything on restart. SQLModel turns tables into Python classes; sessions come from Depends.",
    "Moving to Supabase (PostgreSQL in the cloud) changes one line: the DATABASE_URL in your .env file (use the Session pooler connection string).",
    "Authentication answers who you are; authorization answers what you may do. 401 means not logged in; 403 means logged in but not allowed.",
    "Never store passwords. Store a hash, made with pwdlib and Argon2.",
    "A JWT has a header, a payload and a signature, plus an expiry. Anyone can read the payload, so never put a password inside it.",
    "OAuth2PasswordBearer protects routes; an admin-only route checks the role inside the token."
   ],
   "chapters": [
    [
     "0:00",
     "What we will build"
    ],
    [
     "0:20",
     "The plan: 4 steps"
    ],
    [
     "0:40",
     "What is FastAPI"
    ],
    [
     "1:16",
     "Your first API"
    ],
    [
     "2:27",
     "Add a database"
    ],
    [
     "3:50",
     "Supabase in the cloud"
    ],
    [
     "5:17",
     "Security basics"
    ],
    [
     "6:11",
     "JWT tokens"
    ],
    [
     "6:57",
     "JWT login in code"
    ],
    [
     "8:02",
     "Live demo"
    ],
    [
     "8:29",
     "The big picture"
    ],
    [
     "9:10",
     "Common mistakes"
    ],
    [
     "9:34",
     "Recap"
    ]
   ],
   "code": [
    {
     "label": "Install",
     "text": "pip install \"fastapi[standard]\" sqlmodel \"psycopg[binary]\" pyjwt \"pwdlib[argon2]\""
    },
    {
     "label": "Run the app",
     "text": "fastapi dev main.py"
    },
    {
     "label": "Make a secret key",
     "text": "python -c \"import secrets; print(secrets.token_hex(32))\""
    }
   ],
   "safety": [
    "Never commit your .env file. Add it to .gitignore.",
    "In Supabase, turn on Row Level Security for your tables.",
    "A JWT payload can be read by anyone. Never put a password inside it."
   ],
   "practice": "Build the shop API from the video, add an /orders endpoint, and let only logged-in users place an order. Push it to GitHub without your .env file.",
   "shorts": [
    {
     "id": "re-_9kxGjI4",
     "title": "A working API in 5 lines of Python"
    },
    {
     "id": "4iuWME2fYMU",
     "title": "Your API forgets everything on restart. Here is the fix."
    },
    {
     "id": "ZJqBWd-AIOM",
     "title": "Free cloud database for FastAPI: Supabase in 3 steps"
    },
    {
     "id": "EJ2s6hxB26k",
     "title": "What's inside a JWT? 401 vs 403 explained"
    }
   ],
   "part": "3",
   "status": "live"
  },
  {
   "id": "mongodb-python",
   "topic": "databases",
   "title": "MongoDB for AI and ML",
   "youtube": "WF8AsC26sVw",
   "duration": "10:44",
   "summary": "MongoDB stores data as documents, like filled-in forms, instead of rows in a table. This lesson covers everything an AI and ML learner needs: CRUD, indexes, aggregation pipelines, PyMongo with pandas, vector search for RAG, and a free cloud database on MongoDB Atlas. Every output comes from a real database.",
   "analogy": "Documents are filled-in forms, collections are folders, and a database is the cupboard. Searching without an index is like finding one word by reading the whole book page by page; an index is the book's index at the back.",
   "points": [
    "SQL vs MongoDB: a row becomes a document, a table becomes a collection, a column becomes a field. Every document has an _id.",
    "CRUD in mongosh: insertOne and insertMany, find with filters and projections ($gt, $lt, $in), sort and limit, updateOne with $set, $inc and $push, deleteOne.",
    "Documents can hold lists and other documents; reach inside with dot notation, like customer.city.",
    "Indexes: a collection scan read 200,000 documents in 78 ms; after one createIndex, an index scan read 46 documents in under 1 ms.",
    "Aggregation pipelines work like an assembly line: $match, $group, $sort, $limit, $unwind and $lookup, each stage passing its result to the next. Great for ML features.",
    "PyMongo plus pandas: load documents into a DataFrame, then save predictions back.",
    "Vector search: embeddings place sentences on a map of meaning, so you can search by meaning, not words. This is the R in RAG.",
    "MongoDB Atlas gives you a free cloud cluster: create a database user, allow your IP, keep the connection string in .env."
   ],
   "chapters": [
    [
     "0:00",
     "Search by meaning (demo)"
    ],
    [
     "0:21",
     "The plan: 4 steps"
    ],
    [
     "0:43",
     "What is MongoDB"
    ],
    [
     "2:13",
     "Create: save data"
    ],
    [
     "3:06",
     "Read: find data"
    ],
    [
     "4:11",
     "Update and delete"
    ],
    [
     "4:46",
     "Indexes: make it fast"
    ],
    [
     "5:34",
     "Aggregation pipelines"
    ],
    [
     "6:28",
     "Python and pandas"
    ],
    [
     "7:08",
     "Vector search for AI"
    ],
    [
     "8:21",
     "MongoDB Atlas"
    ],
    [
     "8:59",
     "MongoDB or SQL?"
    ],
    [
     "9:38",
     "Common mistakes"
    ],
    [
     "10:05",
     "Recap"
    ]
   ],
   "code": [
    {
     "label": "mongosh",
     "text": "mongosh\nuse chai_shop\ndb.reviews.insertOne({ name: \"Asha\", city: \"Bengaluru\", rating: 5 })\ndb.reviews.find({ city: \"Pune\" }, { name: 1, rating: 1, _id: 0 })\ndb.orders.createIndex({ \"customer.id\": 1 })"
    },
    {
     "label": "Python",
     "text": "pip install pymongo pandas python-dotenv"
    }
   ],
   "safety": [
    "Keep your connection string in a .env file, and add .env to .gitignore.",
    "In Atlas, allow only your own IP address. Avoid 0.0.0.0/0 (access from anywhere).",
    "deleteMany({}) with an empty filter deletes every document."
   ],
   "practice": "Create a free Atlas cluster, add 20 reviews, find the 5-star ones and load them into pandas.",
   "shorts": [
    {
     "id": "OVW0xUclgCE",
     "title": "SQL vs MongoDB in 30 seconds"
    },
    {
     "id": "LfjiPSY3Qyo",
     "title": "One MongoDB index: 78 ms to under 1 ms"
    },
    {
     "id": "KZtW44yuwyE",
     "title": "MongoDB to pandas for machine learning"
    },
    {
     "id": "Y8VwDanjv7E",
     "title": "How AI apps search by meaning (vector search)"
    }
   ],
   "part": "4a",
   "status": "live"
  },
  {
   "id": "graph-databases-neo4j",
   "topic": "databases",
   "part": "4b",
   "status": "soon",
   "title": "Graph databases with Neo4j",
   "summary": "Some data is all about connections: which student studies which course, who knows whom. A graph database stores those links directly, so 'friends of friends' questions stay fast.",
   "learn": [
    "Nodes, relationships and properties, explained with students and courses",
    "Writing Cypher queries to create and find connections",
    "Running Neo4j in Docker, and when to pick a graph over SQL or MongoDB"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "docker-for-ai",
   "topic": "docker",
   "title": "Docker for AI and ML",
   "youtube": "F_5hD1MIGdE",
   "duration": "15:52",
   "summary": "Docker packs your app, the right Python and the exact library versions into one box that runs the same on every computer. We pack a real AI model (a handwritten digit reader) into an image, run it, keep its data with volumes, and run it next to MongoDB with Docker Compose.",
   "analogy": "A shipping container: whatever is inside, every ship and truck in the world can carry it. And containers vs virtual machines are like flats in one building (sharing the foundation) vs separate houses.",
   "points": [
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
   "chapters": [
    [
     "0:00",
     "Works on my machine? (demo)"
    ],
    [
     "0:24",
     "The plan: 4 parts"
    ],
    [
     "0:45",
     "Why Docker?"
    ],
    [
     "2:25",
     "Containers vs virtual machines"
    ],
    [
     "3:34",
     "Image, container, registry"
    ],
    [
     "4:19",
     "Install and first run"
    ],
    [
     "5:22",
     "Our AI app"
    ],
    [
     "6:16",
     "Write a Dockerfile"
    ],
    [
     "7:46",
     "Build the image"
    ],
    [
     "8:28",
     "Run it: ports"
    ],
    [
     "9:16",
     "Everyday commands"
    ],
    [
     "10:01",
     "Volumes: keep your data"
    ],
    [
     "11:05",
     "Settings and secrets"
    ],
    [
     "11:36",
     "Docker Compose"
    ],
    [
     "12:39",
     "Share and deploy"
    ],
    [
     "13:12",
     "Docker for AI: GPUs and big models"
    ],
    [
     "14:24",
     "Common mistakes"
    ],
    [
     "15:06",
     "Recap"
    ]
   ],
   "code": [
    {
     "label": "The 7-line Dockerfile",
     "text": "FROM python:3.13-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nEXPOSE 8000\nCMD [\"fastapi\", \"run\", \"main.py\", \"--port\", \"8000\"]"
    },
    {
     "label": "Build and run",
     "text": "docker build -t digit-reader:1.0 .\ndocker run -d -p 8000:8000 --name digits digit-reader:1.0\ndocker ps\ndocker logs digits\ndocker exec -it digits bash"
    },
    {
     "label": "Volumes and Compose",
     "text": "docker run -d --name db -v mongo-data:/data/db mongo:9.0\ndocker compose up -d\ndocker compose down"
    }
   ],
   "safety": [
    "Never put API keys or passwords in a Dockerfile or an image. Pass them in with -e or --env-file.",
    "Add .env to .dockerignore and .gitignore.",
    "docker compose down -v also deletes the volume and its data."
   ],
   "practice": "Change the model to n_estimators=50, rebuild it as digit-reader:1.1, and run both versions side by side on ports 8000 and 8001.",
   "shorts": [
    {
     "id": "YPqC-jslxQM",
     "title": "It works on my machine? Docker fixes this"
    },
    {
     "id": "hLQn35jMGDo",
     "title": "Image, container, registry: Docker in 30 seconds"
    },
    {
     "id": "Y9yfpgWs0EA",
     "title": "Pack an AI model into Docker in 7 lines"
    },
    {
     "id": "h9rLEfX4C1w",
     "title": "Docker vs virtual machine: the difference"
    },
    {
     "id": "N6WskbRV4HA",
     "title": "Delete a container and your data is gone, unless..."
    },
    {
     "id": "Y7Arx8GEf6I",
     "title": "AI app + database with one command: Docker Compose"
    }
   ],
   "part": "5",
   "status": "live"
  },
  {
   "id": "kubernetes-basics",
   "topic": "kubernetes",
   "title": "Kubernetes explained simply",
   "youtube": "",
   "duration": "10:03",
   "summary": "One container can only serve so many people. Kubernetes runs copies of your containers on many machines, adds more when visitors grow, and replaces any that crash. This lesson explains how a cluster is organised, then builds a real one with 4 machines and runs a first app.",
   "analogy": "A supermarket manager opens more counters when the queue grows, and sends someone else when a cashier goes home sick. Customers never notice. Inside, a cluster works like an office: a head office (the control plane) and many staff (worker nodes).",
   "points": [
    "You describe what you want (\"keep 3 copies running\") and Kubernetes keeps it that way: scaling, self-healing and sharing visitors.",
    "A cluster is a control plane plus worker nodes. A node is one machine. A pod is a small shell holding one or more containers.",
    "Control plane: the API server is the reception desk, etcd is the record book, the scheduler picks a machine, the controller manager keeps promises.",
    "Each worker runs the kubelet (team lead), kube-proxy (network) and your pods.",
    "kind makes a real cluster inside Docker: 1 control plane and 3 workers came up in about 30 seconds.",
    "kubectl get nodes, get namespaces and get pods -A -o wide show the cluster, including Kubernetes' own parts (etcd, API server, scheduler, controller manager, kube-proxy, kindnet, CoreDNS).",
    "kubectl run starts a pod; describe shows which worker the scheduler picked; port-forward opens it on your laptop.",
    "A pod you start alone does not come back when deleted. The next Kubernetes lesson fixes this with a Deployment."
   ],
   "chapters": [
    [
     "0:00",
     "Too many visitors? (the problem)"
    ],
    [
     "0:23",
     "The plan: 4 parts"
    ],
    [
     "0:44",
     "Why one container is not enough"
    ],
    [
     "1:44",
     "What Kubernetes is"
    ],
    [
     "2:45",
     "Cluster, control plane and workers"
    ],
    [
     "3:46",
     "Worker nodes and pods"
    ],
    [
     "4:37",
     "Make a real cluster with kind"
    ],
    [
     "5:25",
     "Nodes and namespaces"
    ],
    [
     "6:10",
     "Kubernetes' own pods"
    ],
    [
     "7:05",
     "Run your first app"
    ],
    [
     "7:48",
     "Open it with port-forward"
    ],
    [
     "8:24",
     "Delete a pod: what happens?"
    ],
    [
     "8:50",
     "Common mistakes"
    ],
    [
     "9:18",
     "Recap and practice"
    ]
   ],
   "code": [
    {
     "label": "kind-config.yaml",
     "text": "kind: Cluster\napiVersion: kind.x-k8s.io/v1alpha4\nnodes:\n  - role: control-plane\n  - role: worker\n  - role: worker\n  - role: worker"
    },
    {
     "label": "Commands",
     "text": "kind create cluster --name day6 --config kind-config.yaml\nkubectl get nodes -o wide\nkubectl get namespaces\nkubectl get pods -A -o wide\nkubectl run nginx-pod --image=nginx:alpine\nkubectl get pods -o wide\nkubectl describe pod nginx-pod\nkubectl port-forward pod/nginx-pod 5000:80\nkubectl delete pod nginx-pod"
    }
   ],
   "practice": "Make a cluster with 3 workers, run a pod with a different image (httpd), open it with port-forward, then delete it.",
   "shorts": [
    {
     "id": "",
     "title": "What is Kubernetes? The supermarket answer"
    },
    {
     "id": "",
     "title": "Kubernetes is built like an office"
    },
    {
     "id": "",
     "title": "Pod, node, cluster in 60 seconds"
    },
    {
     "id": "",
     "title": "Your first app on Kubernetes in 3 commands"
    }
   ],
   "part": "6a",
   "status": "ready"
  },
  {
   "id": "kubernetes-deployments",
   "topic": "kubernetes",
   "title": "Deployment, scaling and self-healing",
   "youtube": "",
   "duration": "8:38",
   "summary": "Our own FastAPI app on Kubernetes, step by step. We run 3 copies with a Deployment, scale to 5, delete a pod on purpose and watch it come back, put a Service in front, prove the load sharing, and update the app without closing it.",
   "analogy": "A call centre. Customers call one phone number (the Service), and many agents (pods) answer. If an agent goes home, the manager calls in a new one. A Deployment is a standing order: \"always keep 3 agents on the phones\".",
   "points": [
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
   "chapters": [
    [
     "0:00",
     "A pod that comes back (preview)"
    ],
    [
     "0:19",
     "The plan"
    ],
    [
     "0:41",
     "What we are building"
    ],
    [
     "1:06",
     "Our app, tested in Docker"
    ],
    [
     "2:03",
     "A real cluster"
    ],
    [
     "2:21",
     "deployment.yaml: the promise"
    ],
    [
     "3:34",
     "Apply it: 3 copies"
    ],
    [
     "4:24",
     "Scaling to 5"
    ],
    [
     "4:47",
     "Self-healing, for real"
    ],
    [
     "5:19",
     "Service: one phone number"
    ],
    [
     "5:54",
     "The port-forward surprise"
    ],
    [
     "6:17",
     "Load sharing, proven"
    ],
    [
     "6:40",
     "Bonus: update without downtime"
    ],
    [
     "7:04",
     "What production uses"
    ],
    [
     "7:26",
     "Common mistakes"
    ],
    [
     "7:57",
     "Recap and practice"
    ]
   ],
   "code": [
    {
     "label": "Build and load",
     "text": "docker build -t fastapi-k8s:v1 .\nkind create cluster --name day7 --config kind-config.yaml\nkind load docker-image fastapi-k8s:v1 --name day7"
    },
    {
     "label": "Deploy, scale, heal",
     "text": "kubectl apply -f deployment.yaml\nkubectl rollout status deployment/fastapi-deployment\nkubectl get pods -o wide\nkubectl scale deployment fastapi-deployment --replicas=5\nkubectl delete pod POD_NAME"
    },
    {
     "label": "Service and load sharing",
     "text": "kubectl apply -f service.yaml\nkubectl get services\nkubectl port-forward service/fastapi-service 5008:80\nkubectl run load-test --rm -i --restart=Never --image=curlimages/curl -- sh -c 'for i in 1 2 3 4 5 6 7 8 9 10; do curl -s fastapi-service; echo; done'"
    },
    {
     "label": "Update and undo",
     "text": "kubectl set image deployment/fastapi-deployment fastapi=fastapi-k8s:v2\nkubectl rollout undo deployment/fastapi-deployment"
    }
   ],
   "practice": "Run 3 copies, scale to 4, delete one, and call the Service 10 times from a curl pod. Count how many different pods answered.",
   "shorts": [
    {
     "id": "",
     "title": "I deleted a Kubernetes pod on purpose"
    },
    {
     "id": "",
     "title": "Kubernetes Deployment = a standing order"
    },
    {
     "id": "",
     "title": "Kubernetes Service: one number, many pods"
    },
    {
     "id": "",
     "title": "Load balancing broken? Check port-forward"
    }
   ],
   "part": "6b",
   "status": "ready"
  },
  {
   "id": "kubernetes-real-project",
   "topic": "kubernetes",
   "title": "A real project: APIs, databases and namespaces",
   "youtube": "",
   "duration": "8:22",
   "summary": "A whole system on Kubernetes: an API gateway, a users API and an orders API, two Postgres databases, MongoDB for receipts, Redis, background workers and monitoring. 9 namespaces, 3 machines and 13 pods. Then we use it, scale one part, look inside MongoDB, and delete the database pod to see the data survive.",
   "analogy": "A restaurant: a host at the door (the gateway), two counters (the APIs), record books (Postgres), a receipts drawer (MongoDB), a whiteboard staff sign every few seconds (Redis and the workers), and a manager reading it (monitoring).",
   "points": [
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
   "chapters": [
    [
     "0:00",
     "One app, 13 pods (preview)"
    ],
    [
     "0:19",
     "The plan"
    ],
    [
     "0:41",
     "The design: a restaurant"
    ],
    [
     "1:15",
     "The classroom cluster"
    ],
    [
     "1:53",
     "Nine namespaces"
    ],
    [
     "2:18",
     "Databases that remember (StatefulSets)"
    ],
    [
     "3:03",
     "APIs that find each other by name"
    ],
    [
     "3:41",
     "Everything running (and a real restart)"
    ],
    [
     "4:17",
     "Using the system"
    ],
    [
     "5:10",
     "Scaling one part"
    ],
    [
     "5:31",
     "Inside MongoDB"
    ],
    [
     "5:54",
     "Delete the database pod"
    ],
    [
     "6:18",
     "Logs"
    ],
    [
     "6:31",
     "172 vs 10 addresses"
    ],
    [
     "6:53",
     "In a real company"
    ],
    [
     "7:12",
     "Common mistakes"
    ],
    [
     "7:40",
     "Recap and practice"
    ]
   ],
   "code": [
    {
     "label": "Build the system",
     "text": "kind create cluster --name classroom --config kind-config.yaml\ndocker build -t classroom-api:v1 .\nkind load docker-image classroom-api:v1 --name classroom\nkubectl apply -f k8s/01-namespaces.yaml\nkubectl apply -f k8s/02-databases.yaml\nkubectl apply -f k8s/03-apis.yaml\nkubectl apply -f k8s/04-worker-monitoring.yaml"
    },
    {
     "label": "Look at it",
     "text": "kubectl get pods -A -o wide\nkubectl get statefulsets -A\nkubectl get pvc -A\nkubectl port-forward -n gateway service/gateway 8000:80"
    },
    {
     "label": "Scale, look inside, delete",
     "text": "kubectl scale deployment users-api -n users --replicas=5\nkubectl exec -it -n documents mongo-0 -- mongosh\nkubectl delete pod mongo-0 -n documents\nkubectl logs -n worker deployment/worker --tail=4"
    }
   ],
   "safety": [
    "The demo password in the files is only for the class. In real projects, put passwords in a Kubernetes Secret."
   ],
   "practice": "Add a products API with its own database, scale it to 3, and call it through the gateway.",
   "shorts": [
    {
     "id": "",
     "title": "A real system on Kubernetes, explained like a restaurant"
    },
    {
     "id": "",
     "title": "I deleted my database pod on Kubernetes"
    },
    {
     "id": "",
     "title": "How Kubernetes apps find each other"
    },
    {
     "id": "",
     "title": "Kubernetes: 172 vs 10 addresses, explained"
    }
   ],
   "part": "6c",
   "status": "ready"
  },
  {
   "id": "kubernetes-inside-the-cluster",
   "topic": "kubernetes",
   "part": "6d",
   "status": "soon",
   "title": "Inside the cluster: how Kubernetes runs a FastAPI app",
   "summary": "What actually happens after you type kubectl apply: the API server, etcd, the scheduler and the controllers work together to keep your app running.",
   "learn": [
    "The control plane: API server, etcd, scheduler and controller manager",
    "What kubelet and kube-proxy do on every worker node",
    "Deploying a FastAPI app and watching Kubernetes keep it alive"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "terraform-introduction",
   "topic": "terraform",
   "part": "7a",
   "status": "soon",
   "title": "Terraform: infrastructure as code, from zero",
   "summary": "Instead of clicking around a cloud console, you write what you want in a file and Terraform builds it. Same file, same result, every time.",
   "learn": [
    "Why infrastructure as code beats clicking in the console",
    "Installing the Terraform CLI and connecting it to AWS safely with an IAM user",
    "Providers, regions and your first init, plan and apply"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "terraform-variables",
   "topic": "terraform",
   "part": "7b",
   "status": "soon",
   "title": "Terraform variables, conditions and reusable code",
   "summary": "Hard-coded values make files brittle. Variables, locals and conditions let one Terraform setup serve both testing and production.",
   "learn": [
    "Input variables, default values and .tfvars files",
    "Locals and outputs, so you never repeat yourself",
    "Conditions and count to switch resources on or off"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "terraform-local-and-aws",
   "topic": "terraform",
   "part": "7c",
   "status": "soon",
   "title": "Terraform on your laptop and on AWS",
   "summary": "Practise safely: first run Docker containers on your own laptop with Terraform, then create real AWS resources and remove them cleanly with terraform destroy.",
   "learn": [
    "The Docker provider: run containers from Terraform locally",
    "Creating AWS resources such as a server and a load balancer",
    "State and terraform destroy, so there is never a surprise bill"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "cloud-network-building-blocks",
   "topic": "terraform",
   "part": "7d",
   "status": "soon",
   "title": "Cloud network building blocks: VPC, subnets and CIDR",
   "summary": "Every cloud app lives inside a private network. See how a VPC is split into subnets, what a range like 10.0.0.0/16 means, and how traffic finds its way.",
   "learn": [
    "VPC, public and private subnets, route tables and internet gateways",
    "Reading CIDR ranges and planning IP addresses",
    "Terraform, OpenTofu and Pulumi: the main ways to write infrastructure"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "kubernetes-and-terraform",
   "topic": "terraform",
   "part": "7e",
   "status": "soon",
   "title": "Kubernetes and Terraform together",
   "summary": "Terraform builds the ground: servers, networks and clusters. Kubernetes runs the apps on top. One real example shows how the two fit.",
   "learn": [
    "Who does what: Terraform for infrastructure, Kubernetes for apps",
    "Deployments, replicas and port-forwarding in the example app",
    "A simple flow from terraform apply to kubectl apply"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "aws-for-ai",
   "topic": "cloud",
   "part": "8a",
   "status": "soon",
   "title": "AWS services behind real AI apps",
   "summary": "The main AWS building blocks behind AI products: servers, containers, databases and serverless, and when to use each.",
   "learn": [
    "Compute: EC2 instance families, and GPUs for AI",
    "Containers on AWS: ECR, ECS and EKS",
    "Data and serverless: RDS, DynamoDB, S3 and Lambda"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "aws-azure-gcp",
   "topic": "cloud",
   "part": "8b",
   "status": "soon",
   "title": "AWS vs Azure vs Google Cloud",
   "summary": "The three big clouds offer the same core services under different names. A side-by-side map so you can move between them with confidence.",
   "learn": [
    "Matching services across the three clouds",
    "How server families and pricing are organised",
    "How to choose a cloud for a project"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "system-design-scaling",
   "topic": "system-design",
   "part": "9a",
   "status": "soon",
   "title": "System design basics: scaling, load balancers and CDNs",
   "summary": "What happens when an app grows from 100 users to a million? Scaling up versus scaling out, load balancers, CDNs, availability and durability.",
   "learn": [
    "Vertical vs horizontal scaling",
    "Load balancers and CDNs such as CloudFront and Cloudflare",
    "Availability vs durability, and what a high-level design (HLD) is"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "system-design-building-blocks",
   "topic": "system-design",
   "part": "9b",
   "status": "soon",
   "title": "How the internet and apps fit together",
   "summary": "The skeleton under every system: the OSI layers, IP addresses and domains, and why teams move from one big app (monolith) to microservices.",
   "learn": [
    "The OSI model in plain words",
    "IP addresses, DNS and domains",
    "Monolith vs microservices: the trade-offs"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "cpus-gpus-flops",
   "topic": "system-design",
   "part": "9c",
   "status": "soon",
   "title": "CPUs, GPUs and FLOPs: sizing hardware for AI",
   "summary": "Why AI runs on GPUs, what a FLOP is, and how to estimate whether a model will fit in memory and how fast it will answer.",
   "learn": [
    "CPU vs GPU, and why AI maths loves GPUs",
    "FLOPs: estimating compute for training and answering",
    "Memory, and choosing a GPU like the H100"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "ai-system-design",
   "topic": "system-design",
   "part": "9d",
   "status": "soon",
   "title": "AI system design: LLMs, embeddings and RAG",
   "summary": "The building blocks of an AI product: how large language models read text, how embeddings turn meaning into numbers, and where RAG fits in.",
   "learn": [
    "How LLMs read and write text",
    "Embeddings: meaning as numbers",
    "Why RAG gives an LLM fresh and private knowledge"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "ai-system-design-roadmap",
   "topic": "system-design",
   "part": "9e",
   "status": "soon",
   "title": "The AI system design roadmap",
   "summary": "A map of the AI landscape: model families and providers, open and closed models, and the core pieces you need to design any AI system.",
   "learn": [
    "Model families and providers, open and closed",
    "The core pieces: text models, embeddings, RAG, agents",
    "A step-by-step plan for learning AI system design"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "embeddings-and-vector-databases",
   "topic": "rag",
   "part": "10a",
   "status": "soon",
   "title": "Embeddings and vector databases",
   "summary": "Computers can't compare meanings directly, so we turn text into lists of numbers called embeddings and keep them in a vector database like Qdrant.",
   "learn": [
    "What an embedding is and what its dimensions mean",
    "Collections, points and payloads in Qdrant",
    "Preparing data before turning it into vectors"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "how-vector-search-works",
   "topic": "rag",
   "part": "10b",
   "status": "soon",
   "title": "How vector search finds the closest match",
   "summary": "The maths behind 'find similar', explained with simple arrows: distance, cosine similarity and nearest-neighbour search.",
   "learn": [
    "Length, direction and cosine similarity",
    "Distance vs cosine: when each one fits",
    "Nearest-neighbour search, and why big systems use a fast approximate version"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "chunking-techniques",
   "topic": "rag",
   "part": "10c",
   "status": "soon",
   "title": "Chunking: cutting documents the right way",
   "summary": "RAG answers are only as good as the pieces you store. Compare fixed-size, sentence, paragraph, semantic and proposition-based chunking, with overlap.",
   "learn": [
    "Character, sentence and paragraph chunking",
    "Overlap, and why it stops answers losing context",
    "Semantic and proposition-based chunking for better answers"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "pdf-data-processing",
   "topic": "rag",
   "part": "10d",
   "status": "soon",
   "title": "Getting text and tables out of PDFs",
   "summary": "Real documents are messy PDFs. Pull out text, tables and images with tools like pdfplumber, and use OCR when a page is only a picture.",
   "learn": [
    "Extracting text page by page",
    "Pulling tables out cleanly",
    "OCR for scanned pages"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "images-in-rag",
   "topic": "rag",
   "part": "10e",
   "status": "soon",
   "title": "Images in RAG: search pictures by meaning",
   "summary": "Store image embeddings so a question like 'person wearing a grey t-shirt' finds the right photos.",
   "learn": [
    "Turning images into embeddings",
    "Storing image vectors with their details in Qdrant",
    "Searching images with words, and handling API limits"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "rag-pipeline",
   "topic": "rag",
   "part": "10f",
   "status": "soon",
   "title": "Building a RAG pipeline end to end",
   "summary": "From raw documents to answers: load, chunk, embed, store in Qdrant, fetch the best pieces and let the model answer with sources.",
   "learn": [
    "The full pipeline: load, chunk, embed, store",
    "Retrieval, and building a good prompt from the results",
    "Common mistakes that make RAG answers wrong"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "rag-evals-and-traces",
   "topic": "rag",
   "part": "10g",
   "status": "soon",
   "title": "Testing RAG: evals and traces",
   "summary": "How do you know a RAG system is good? Measure retrieval with precision, recall and MRR, check that answers stick to the sources, and trace every step in LangSmith.",
   "learn": [
    "Precision, recall and mean reciprocal rank (MRR)",
    "Faithfulness: is the answer supported by the sources?",
    "Tracing a request step by step with LangSmith"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "how-models-are-trained",
   "topic": "fine-tuning",
   "part": "11a",
   "status": "soon",
   "title": "How AI models are trained",
   "summary": "Training from scratch versus fine-tuning, learning with and without labels, and why training needs so many GPUs and so much data.",
   "learn": [
    "Training methods: from scratch, fine-tuning, supervised, unsupervised",
    "Parameters, epochs and FLOPs in plain words",
    "Renting GPUs, and why they are often out of stock"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "lora-fine-tuning",
   "topic": "fine-tuning",
   "part": "11b",
   "status": "soon",
   "title": "LoRA fine-tuning explained",
   "summary": "Fine-tune a big model cheaply: freeze its weights and train small add-on layers. What rank, alpha and quantization really mean.",
   "learn": [
    "Full fine-tuning vs LoRA adapters",
    "Rank, alpha and trainable parameters",
    "Quantization: fitting a model into less memory"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "training-on-a-cloud-gpu",
   "topic": "fine-tuning",
   "part": "11c",
   "status": "soon",
   "title": "Training a model on a cloud GPU",
   "summary": "A real training run: connect to a rented GPU server, train for a few rounds, watch the error go down and save checkpoints.",
   "learn": [
    "Setting up a cloud GPU server with SSH keys",
    "Epochs, loss and checkpoints",
    "Tracking experiments with MLflow"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "precision-recall-roc",
   "topic": "fine-tuning",
   "part": "11d",
   "status": "soon",
   "title": "Is the model any good? Precision, recall and ROC",
   "summary": "Accuracy can lie. Use the confusion matrix, precision, recall, thresholds and the ROC curve to judge a fraud-detection model honestly.",
   "learn": [
    "True and false positives, and the confusion matrix",
    "Precision vs recall, and choosing a threshold",
    "The ROC curve and AUC"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "fine-tuning-code-walkthrough",
   "topic": "fine-tuning",
   "part": "11e",
   "status": "soon",
   "title": "Fine-tuning code, line by line",
   "summary": "Read real training code step by step: tokenizer, dataset, trainer, optimizer and LoRA settings for a text-classification model.",
   "learn": [
    "Tokenizers and preparing the data",
    "The trainer, optimizer and learning rate",
    "Running on a CUDA GPU and saving the result"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "what-is-an-ai-agent",
   "topic": "agents",
   "part": "12a",
   "status": "soon",
   "title": "What is an AI agent?",
   "summary": "A chatbot only talks; an agent can act. It thinks, picks a tool, uses it and checks the result. Built with a simple refund-helper example.",
   "learn": [
    "Model + tools + a loop = an agent",
    "Function calling: how an agent uses tools",
    "Seeing every step the agent took with LangSmith"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "agent-guardrails",
   "topic": "agents",
   "part": "12b",
   "status": "soon",
   "title": "Guardrails and middleware for safe agents",
   "summary": "Before an agent acts, check it: hide personal data, enforce business rules, and stop unsafe actions with middleware.",
   "learn": [
    "What middleware does in an agent",
    "Guardrails that hide personal data (PII)",
    "Business rules such as refund eligibility"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "agent-memory",
   "topic": "agents",
   "part": "12c",
   "status": "soon",
   "title": "Agent memory and human-in-the-loop",
   "summary": "Give agents short- and long-term memory, and make them pause for a person's 'yes' before important actions.",
   "learn": [
    "Short-term vs long-term memory",
    "Saving memory with SQLite",
    "Interrupts: getting human approval"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "langgraph-agents",
   "topic": "agents",
   "part": "12d",
   "status": "soon",
   "title": "LangGraph agents: planner and critic",
   "summary": "LangGraph builds an agent as a map of steps. Make a planner that drafts, a critic that reviews, and a loop that improves the answer.",
   "learn": [
    "Nodes, edges and state in LangGraph",
    "Reactive vs reflective agents",
    "A planner and critic loop"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "agent-patterns",
   "topic": "agents",
   "part": "12e",
   "status": "soon",
   "title": "Agent patterns: supervisor, sequential and collaborative",
   "summary": "Designs with many agents: a supervisor that hands out work, agents in a line, agents that work together, and agents that fix their own mistakes.",
   "learn": [
    "Supervisor and worker agents",
    "Sequential vs collaborative designs",
    "Goal-based, reactive and reflective agents"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "langgraph-state-and-feedback",
   "topic": "agents",
   "part": "12f",
   "status": "soon",
   "title": "LangGraph state and feedback loops",
   "summary": "Build a stock-and-inventory agent where information flows between steps and conditions decide what happens next.",
   "learn": [
    "State that travels between steps",
    "Conditional edges",
    "Feedback loops, and the temperature setting"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "agentic-rag-loan-assistant",
   "topic": "agents",
   "part": "12g",
   "status": "soon",
   "title": "Agentic RAG: a loan-approval assistant",
   "summary": "Combine agents with RAG: an assistant that reads policy documents, checks eligibility and explains its decision, with every step traced.",
   "learn": [
    "Designing an agentic RAG system",
    "Checking eligibility against policy documents",
    "Setting up tracing and keys safely"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "mcp-practical",
   "topic": "mcp",
   "part": "13a",
   "status": "soon",
   "title": "MCP: connect AI to your tools and data",
   "summary": "The Model Context Protocol is a standard plug that lets an AI app use your databases and tools. Build an MCP server for a student database.",
   "learn": [
    "What MCP servers and clients are",
    "Turning database functions into MCP tools",
    "Protecting an MCP server with tokens"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "hospital-mcp-project",
   "topic": "mcp",
   "part": "13b",
   "status": "soon",
   "title": "Project: a hospital assistant with MCP",
   "summary": "A complete project: an MCP server that checks free beds, books appointments and looks up medicines for a hospital.",
   "learn": [
    "Designing tools for appointments, beds and medicines",
    "How MCP uses JSON-RPC behind the scenes",
    "Running it inside a private cloud network"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "chatgpt-masterclass",
   "topic": "ai-tools",
   "part": "14a",
   "status": "soon",
   "title": "ChatGPT masterclass: prompts that work",
   "summary": "Get far better answers from ChatGPT: give context, ask for a format, and use it as a tutor, adviser and research helper.",
   "learn": [
    "How to write a clear prompt",
    "Using ChatGPT for learning, advice and research",
    "Spotting wrong or made-up answers"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "getting-started-with-claude",
   "topic": "ai-tools",
   "part": "14b",
   "status": "soon",
   "title": "Getting started with Claude",
   "summary": "The Claude models, subscription versus API, and the wider set of tools, so you know which option fits personal use and which fits a company.",
   "learn": [
    "The Claude model family",
    "Subscription vs API access",
    "Making Claude ask before it acts"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "claude-code-skills-hooks",
   "topic": "ai-tools",
   "part": "14c",
   "status": "soon",
   "title": "Claude Code: master prompts, skills and hooks",
   "summary": "Use Claude Code on real projects: a CLAUDE.md file with project rules, reusable skills, hooks and helper agents for reviewing and debugging.",
   "learn": [
    "Writing a strong master prompt and CLAUDE.md",
    "Skills and hooks",
    "Helpers for code review and debugging"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "fraud-detection-scoping",
   "topic": "projects",
   "part": "15a",
   "status": "soon",
   "title": "Fraud detection: scoping and GPU sizing",
   "summary": "How a real AI project starts: understand a payments business, agree the scope, and work out peak transactions per second and how much GPU power is needed.",
   "learn": [
    "Turning a business problem into a project scope",
    "Peak transactions per second and safety headroom",
    "Estimating GPUs for training and answering"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "synthetic-data-playbooks",
   "topic": "projects",
   "part": "15b",
   "status": "soon",
   "title": "Synthetic data and investigator playbooks",
   "summary": "When real data is private, create realistic made-up transactions, and write playbooks that guide fraud investigators.",
   "learn": [
    "Why and how to create synthetic data",
    "Signals of fraud: merchant, device and history",
    "Playbooks and guidelines for reviewers"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "streaming-kafka-kinesis",
   "topic": "projects",
   "part": "15c",
   "status": "soon",
   "title": "Streaming data with Kafka and Kinesis",
   "summary": "Payments never stop. Stream transactions in real time with Kafka or Kinesis, and plan how the system is deployed.",
   "learn": [
    "Kafka vs Kinesis",
    "Real-time data pipelines",
    "A deployment plan for training and serving"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "supplier-risk-brief",
   "topic": "projects",
   "part": "15d",
   "status": "soon",
   "title": "A supplier-risk platform: reading the brief",
   "summary": "Start a client project the right way: read the brief, understand suppliers, plants, shipments and risks, and list what the system must do.",
   "learn": [
    "Reading a client brief",
    "Supply-chain risks: supplier tiers, shipments, quality incidents",
    "Turning needs into requirements"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "project-documents",
   "topic": "projects",
   "part": "15e",
   "status": "soon",
   "title": "Project documents: proposal, stakeholders and NFRs",
   "summary": "The documents behind every project: the proposal and its phases, the stakeholder map, who is accountable, and non-functional requirements.",
   "learn": [
    "Writing a proposal with clear phases",
    "Stakeholders, and who is accountable for what",
    "Non-functional requirements: speed, security, reliability"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "architecture-layers",
   "topic": "projects",
   "part": "15f",
   "status": "soon",
   "title": "Architecture: layers, microservices and data lakes",
   "summary": "Design the system: layers and tiers, microservices, a data lake for supplier data, alerts, and serving many customers from one platform.",
   "learn": [
    "Layered architecture",
    "Microservices and modules",
    "Data lakes and alerts"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  },
  {
   "id": "hld-lld-governance",
   "topic": "projects",
   "part": "15g",
   "status": "soon",
   "title": "From high-level to low-level design, with governance",
   "summary": "Go from high-level design to low-level design, bring in documents and business data, use AI on AWS Bedrock, and keep it all governed and safe.",
   "learn": [
    "HLD vs LLD",
    "Bringing in documents and ERP data",
    "Governance, and using AWS Bedrock"
   ],
   "youtube": "",
   "duration": "",
   "shorts": []
  }
 ],
 "aliases": {
  "api-day-1": "apis-explained",
  "git-day-2": "git-and-github",
  "fastapi-day-3": "fastapi-database-jwt",
  "mongodb-day-4": "mongodb-python",
  "docker-day-5": "docker-for-ai",
  "kubernetes-day-6": "kubernetes-basics",
  "kubernetes-day-7": "kubernetes-deployments",
  "kubernetes-day-8": "kubernetes-real-project",
  "mongodb": "databases"
 }
};
