class BankAccount {
    constructor(name, balance,) {
        this.name = name;
        this.balance = balance;
        this.accountNumber = this.generateAccountNumber();
        
    }
    generateAccountNumber() {
        return Math.floor(1000000000 + Math.random() * 9000000000);
    }

    deposit(amount) {
        this.balance += amount;

        return `Deposit successful. New balance: ${this.balance}`;
    }

     withdraw(amount) {
        if (amount > this.balance) {
            return "Insufficient funds.";
        }

        this.balance -= amount;

        return `Withdrawal successful. New balance: ${this.balance}`;
    }

     transfer(receiver, amount) {
    // Balance check
    if (amount > this.balance) {
        return "Insufficient balance.";
    }

    // Transfer
    this.balance -= amount;
    receiver.balance += amount;

    return `Transfer successful.
${this.name}'s balance: ${this.balance}
${receiver.name}'s balance: ${receiver.balance}`;
}
}

let account1 = new BankAccount("mafi", 1000);
let account2 = new BankAccount("jogodo", 500);
let account3 = new BankAccount("John", 2000);
let account4 = new BankAccount("benson", 6000);

console.log(account1);
console.log(account2);

console.log(account1);
console.log(account1.deposit(1000));
console.log(account1);
console.log(account1.withdraw(500));
console.log(account1);
console.log(account2);
console.log(account2.deposit(1000));
console.log(account2);
console.log(account2.withdraw(500));
console.log(account2);
console.log(account1);
console.log(account3)
console.log(account1.transfer(account3, 1500));
console.log(account1);
console.log(account3)
console.log(account3.transfer(account2, 1500));