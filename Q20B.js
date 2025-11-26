function createBankAccount() {
  let balance = 0;
  let transactions = []; 

  return {
    deposit: function(amount) {
      if (amount <= 0) {
        console.log("Deposit amount must be positive");
        return;
      }
      balance += amount;
      transactions.push(`Deposited: ${amount}`);
      console.log("Deposited:", amount);
    },

    withdraw: function(amount) {
      if (amount > balance) {
        console.log("Insufficient balance");
        transactions.push(`Failed withdrawal: ${amount}`);
      } else {
        balance -= amount;
        transactions.push(`Withdrawn: ${amount}`);
        console.log("Withdrawn:", amount);
      }
    },

    getBalance: function() {
      console.log("Current balance:", balance);
      return balance;
    },

    getTransactions: function() {
      console.log("Transaction history:", transactions);
      return transactions.slice();
    }
  };
}

const account = createBankAccount();

account.deposit(500); 
account.withdraw(200); 
account.withdraw(400);  
account.getBalance();   
console.log(account.balance);
account.getTransactions(); 
