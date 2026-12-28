const http = require('http')
const server = http.createServer((req, res) => {
    console.log("Requested URL:", req.url)

    if(req.url === '/') {
       return  res.end("Home Page")
    }
    else if(req.url === '/about') {
      return  res.end("About Page")
    }
    else if(req.url==='/conatct'){
        return res.end("which conatct page you want to visit")
    }
    else if(req.url === '/users') {
        return res.end("Users Page")
    }
    else {
        return res.end("Page Not Found")
    }
    return res.end("")
})

server.listen(3000, () => {
    console.log("Server is running on port 3000")
})