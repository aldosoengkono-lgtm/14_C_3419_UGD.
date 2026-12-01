class CreditCardPayment {
    constructor(amount) {
        this.method = "Credit Card";
        this.amount = amount;
        this.fee = Math.round(amount * 0.02);
    }
}

class EWalletPayment {
    constructor(amount) {
        this.method = "E-Wallet";
        this.amount = amount;
        this.fee = 1500;
    }
}

class PaymentFactory {
    static createPayment(type, amount) {
        if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
            throw new Error("Invalid amount!");
        }

        if (amount > 5000000) {
            throw new Error("Amount exceeds limit!");
        }

        type = type.toLowerCase();

        if (type === "card") {
            return new CreditCardPayment(amount);
        } else if (type === "ewallet") {
            return new EWalletPayment(amount);
        } else {
            throw new Error("Unknown payment type!");
        }
    }
}

class PaymentGateway {
    constructor() {
        if (PaymentGateway.instance) {
            return PaymentGateway.instance;
        }

        this.transactions = [];
        PaymentGateway.instance = this;
    }

    process(payment, amount) {
        if (typeof payment === "string") {
            payment = PaymentFactory.createPayment(payment, amount);
        }

        let id = "TRX-" + String(this.transactions.length + 1).padStart(3, "0");

        let total = payment.amount + payment.fee;

        this.transactions.push({
            id: id,
            method: payment.method,
            amount: payment.amount,
            fee: payment.fee,
            total: total
        });

        console.log(
            `${id} | ${payment.method} | Rp${payment.amount} + fee Rp${payment.fee} = Rp${total}`
        );
    }

    report() {
        let totalFee = 0;

        for (let transaksi of this.transactions) {
            totalFee += transaksi.fee;
        }

        console.log("Jumlah transaksi: " + this.transactions.length);
        console.log("Pendapatan fee: Rp" + totalFee);
    }
}

let g1 = new PaymentGateway();
let g2 = new PaymentGateway();

console.log("Gateway sama: " + (g1 === g2));

g1.process("card", 150000);
g2.process("ewallet", 50000);
g1.process("card", 200000);

try {
    PaymentFactory.createPayment("cash", 1000);
} catch (error) {
    console.log("Error: " + error.message);
}

try {
    PaymentFactory.createPayment("ewallet", -500);
} catch (error) {
    console.log("Error: " + error.message);
}

try {
    PaymentFactory.createPayment("card", 9000000);
} catch (error) {
    console.log("Error: " + error.message);
}

g2.report();