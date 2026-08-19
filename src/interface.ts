// type details = {
//     name: string
//     age: number
//     batch: string
//     isverify: boolean
// }

interface details {
    name: string
    age: number
    batch: string
    isverify: boolean
}

// type course = "BCA" | "MCA" | "Btech"

interface course { c: "BCA" | "MCA" | "Btech" }

class d3 implements course {
    c: "BCA" | "MCA" | "Btech" = "BCA"
}

class d2 implements details {
    name = "raj"
    age = 23
    batch = "bca"
    isverify = true
}

type hardware = "android" | "ios" | "linux"
type software = "android-s" | "ios-s" | "linux-s"
type phone = hardware & software

type user = {
    name: string
    bio?: string
}
const newUser: user = {
    name: "raj"
}