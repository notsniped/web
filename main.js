function rd(target) {
    // Redirects the user to a subpage, or another page.
    if (target == "git") {window.location = "https://github.com/orgs/nkaorg/repositories";}
    else if (target == "isobot") {window.location = "https://github.com/nkaorg/isobot";}
    else if (target == "yatodb") {window.location = "https://nkaorg.github.io/yatodb";}
    else if (target == "iso6.9") {window.location = "https://github.com/nkaorg/iso6.9";}
    else if (target == "skyblockpy") {window.location = "https://github.com/nkaorg/skyblockpy";}
    else if (target == "codebot") {window.location = "https://github.com/nkaorg/codebot";}
    else if (target == "server") {window.location = "https://discord.gg/b5pz8T6Yjr";}
    else {console.error("Page target does not exist.");}
}
