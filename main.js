const path = require("path");
const fs = require("fs");
const events = require("events");
const { EventEmitter } = require("stream");
const os = require("os");








function one() {
    console.log({ file: __filename, folder: __dirname })
}

one()









function two() {

    console.log(path.basename("/user/files/report.pdf"))
}
two()










function three() {
    console.log(path.format({ dir: "/folder", name: "app", ext: ".js" }))
}
three()








function four() {
    console.log(path.extname("/docs/readme.md "))
}

four()








function five() {
    console.log(path.parse("/home/app/main.js"))
}
five()







function six() {
    console.log(path.isAbsolute("/home/user/file.txt"))
}
six()







function seven() {
    console.log(path.join("src", "components", "app.js"))
}
seven()







function eight() {
    console.log(path.resolve("index.js"))
}
eight()







function nine() {
    console.log(path.join("/folder1", "folder2/file.txt"))
}
nine()







function ten() {
    fs.unlink("delete.txt", () => {
        console.log("The file.txt is deleted.")
    })
}
ten()







function eleven() {
    fs.mkdir("newFolder", () => {
        console.log("“Success”")
    })
}
eleven()





function twelve() {
    const event = new EventEmitter()
    event.on("start", () => {
        console.log("Welcome event triggered!")
    })
}
twelve()




function thirteen() {
    const event = new EventEmitter()
    event.on("login", (username) => {
        console.log(`“User logged in: ${username}`)
    })
    event.emit("login", "mohamed ayman")
}
thirteen()








function fourteen() {
    let content = fs.readFileSync("file1.txt", { encoding: "utf8" })
    console.log(content)
}
fourteen()







function fifteen() {
    fs.writeFile("newFile", "async save", () => {})
}

fifteen()








function sixteen() {
    fs.access("folder", fs.constants.F_OK, (error) => {
        if (error) {
            console.log("the file is not exists")
        } else {
            console.log("true")
        }
    })
}
sixteen()







function seventeen() {
    console.log(os.arch())
    console.log(os.platform())
}
seventeen()