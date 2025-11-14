/* eslint-disable max-classes-per-file */

class Payment {
  status = 'pending'
  constructor(amount, recipient) {
    this.amount = amount
    this.recipient = recipient
  }
  process() {
    this.status = 'completed'
    return `Payment of $${this.amount} to ${this.recipient} completed`
  }
  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`
  }
}

class CreditCardPayment extends Payment {
  status = 'pending'
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient)
    this.cardNumber = cardNumber
  }
  process() {
    return `${super.process()} via Credit Card ****${this.cardNumber.slice(15, 19)}`
  }
  getDetails() {
    return `${super.getDetails()} (Card: ****${this.cardNumber.slice(15, 19)})`
  }
}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient)
    this.email = email
  }
  process() {
    return `${super.process()} via PayPal (${this.email})`
  }
  getDetails() {
    return `${super.getDetails()} (PayPal: ${this.email})`
  }
}

const processPayments = (payments) => {
  let total = 0
  payments.forEach(pay => {
    console.log(pay.getDetails())
    console.log(pay.process())
    total += pay.amount
  });
  return total
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
