<!doctype html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>WorkHaven</title>

    <link rel="stylesheet" href="CSS_Files/general.css" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />

    <link rel="icon" type="image/png" sizes="16x16" href="images/faviconsLogo/favicon-16.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="images/faviconsLogo/favicon-32.png" />
    <link rel="icon" type="image/png" sizes="48x48" href="images/faviconsLogo/favicon-48.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="images/faviconsLogo/favicon-180.png" />
</head>

<body>

    <!-- NAVBAR -->
    <nav>
        <div>
            <img class="logo" src="IMAGES/WorkHavenLogo.png" alt="WorkHaven Logo" />
        </div>

        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#" target="_blank">Contact</a></li>
        </ul>

        <button class="btn">Contact Us</button>
    </nav>

    <!-- SAMPLE BUTTON -->
    <button class="btn">Add button text</button>

    <!-- SAMPLE FORM -->
    <h2>Sample form</h2>
    <form action="/submit" method="POST">
        <input type="text" name="username" placeholder="Enter name" />
        <br />
        <input type="password" name="password" placeholder="Enter password" />
        <br />
        <input type="email" name="email" placeholder="Enter email" />
        <br />
        <button type="submit">Send</button>
    </form>

    <!-- FOOTER -->
    <footer>
        <div class="footer-box">

            <div>
                <img class="logo" src="IMAGES/WorkHavenLogo.png" alt="WorkHaven Logo" />
            </div>

            <div>
                <h3>Contact Us</h3>
                <p>Email: <a href="mailto:info@workhaven.com">info@workhaven.com</a></p>
                <p>
                    Location: Calgary AB, Canada
                    <i class="fa-solid fa-location-dot"></i>
                </p>
            </div>

            <div>
                <h3>Social</h3>
                <p>Instagram <a href="#">instagram link</a></p>
                <p>Facebook <a href="#">facebook link</a></p>
            </div>

            <div>
                <h3>Info</h3>
                <p>Workspace rentals</p>
                <p>Flexible offices</p>
            </div>

        </div>

        <!-- MAP -->
        <div class="map">
            <iframe src="https://www.google.com/maps?q=Bow+Valley+College+Calgary&output=embed" width="100%"
                height="400" title="Map showing Bow Valley College Calgary" allowfullscreen loading="lazy">
            </iframe>
        </div>

        <em>
            Group 2 project: A fictional workspace rental company. Course: SODV1201,
            Introduction to Web Programming. Members: Billy, Okechukwu,
            Marc Kellyanne & Killira. Copyright &copy; 2026.
        </em>

    </footer>

</body>

</html>