## Cross-site Scripting (XSS Attack)

### Requirements 

In this lab, we will work on a social network website. An attacker, who is also a user on this website, injects a javascript into its profile, and when a victim visits the attacker's profile page, the injected javascript executes and the attacker gets added to the victim's friends list.

### Setup

Only one VM is sufficient. Source code for the social network website is provided and the website contains the following users:

|  Username |  Password   |  Role    |
|-----------|-------------|----------|
|  Alice    |  password1  | victim   |
|  Bob      |  password2  | attacker |
|  Samy     |  password3  |          |
|  Charlie  |  password4  |          |
|  Dana     |  password5  |          |

### Steps

1. Install node:

```console
$ sudo apt install nodejs
$ sudo apt install npm
$ npm install ejs	// pay attention here, this ejs is a new package which is unique to this lab.
$ npm config set strict-ssl false
$ npm install express@4.18.2
$ npm install express-session  // pay attention here, this express-session is also a new package which is unique to this lab.
$ npm install cookie-parser
$ npm install body-parser@1.20.2
```

2. Set up the social network website:

   The source files are available in the [`code`](code/) folder:

   - [server.js](code/server.js)
   - [index.ejs](code/index.ejs)
   - [login.ejs](code/login.ejs)
   - [profile.ejs](code/profile.ejs)
   - [edit-profile.ejs](code/edit-profile.ejs)

   Navigate to the code directory and start the web server:

   ```console
   $ cd code/
   $ node server.js

3. Open two browser tabs: one in normal mode, the other in **private window** mode. In both of them, access the web server: type localhost:3000. In one tab, login as alice, in the other tab, login as bob.

![alt text](images/lab-xss-login-page.png "Lab xss login page")
![alt text](images/lab-xss-alice-profile.png "Lab xss alice profile")
![alt text](images/lab-xss-bob-profile.png "Lab xss bob profile")

4. Bob clicks on the button "Edit Profile" and adds this script into his profile:

```console
<script> fetch('/add-friend/2'); </script>
``` 

Please refer to these screenshots to make sure you are adding the right content into Bob's profile:

![alt text](images/lab-xss-bob-inject-p1.png "Lab xss attacker injecting script")
![alt text](images/lab-xss-bob-inject-p2.png "Lab xss attacker injecting script")

5. At this moment, any user who visits Bob's profile page will add Bob as the friend. To test this, let Alice visit Bob's profile page, which is located at [http://localhost:3000/user/2](http://localhost:3000/user/2).

![alt text](images/lab-xss-view-bob-profile.png "Lab xss view bob's profile")

6. Alice clicks the button "Go Back to My Profile" to go back to her own profile, and now she sees that Bob is on her friends list. As can be seen from the this screenshot, which proves that the attack is successful, and this concludes the lab.
![alt text](images/lab-xss-attack-success.png "Lab xss attack success")
