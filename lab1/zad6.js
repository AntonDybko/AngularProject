
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    getDetails = () => ({name: this.name, email: this.email})
}

class Admin extends User {
    constructor(name, email, permissions) {
        super(name, email);
        this.permissions = permissions;
    }

    getDetails() {
        const details = super.getDetails();
        details.permissions = this.permissions;
        return details;
    }
}

class Guest extends User {
    constructor(name, email) {
        super(name, email);
    }

    getDetails = () => `Name: ${this.name} (email: ${this.email}).`
}

function printUserDetails(user) {
    const details = user.getDetails();
    console.log(details);
}

const user = new User("Anton Dybko", "ad@gmail.com");
const admin = new Admin("Anton Dybko", "ad@gmail.com", ["read", "write", "delete"]);
const guest = new Guest("Anton Dybko", "ad@gmail.com");

printUserDetails(user);
printUserDetails(admin);
printUserDetails(guest);