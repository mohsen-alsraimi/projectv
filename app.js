// ========================== CONFIG ==============================
const CONTRACT_ADDRESS = "0x3c860af3bcda626E0a757cc43c157D1D8FB4077a";

const ABI = [
    {
        "inputs": [
            { "internalType": "uint256", "name": "id", "type": "uint256" },
            { "internalType": "string", "name": "product", "type": "string" },
            { "internalType": "uint256", "name": "qty", "type": "uint256" }
        ],
        "name": "createBatch",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    {
        "inputs": [
            { "internalType": "uint256", "name": "id", "type": "uint256" },
            { "internalType": "int256", "name": "temperature", "type": "int256" },
            { "internalType": "int256", "name": "humidity", "type": "int256" },
            { "internalType": "string", "name": "location", "type": "string" }
        ],
        "name": "addSensorData",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    {
        "inputs": [
            { "internalType": "uint256", "name": "id", "type": "uint256" },
            { "internalType": "bool", "name": "passed", "type": "bool" }
        ],
        "name": "inspect",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    { "inputs": [{ "internalType": "address", "name": "user", "type": "address" }], "name": "registerProducer", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
    { "inputs": [{ "internalType": "address", "name": "user", "type": "address" }], "name": "registerTransporter", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
    { "inputs": [{ "internalType": "address", "name": "user", "type": "address" }], "name": "registerDistributor", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
    { "inputs": [{ "internalType": "address", "name": "user", "type": "address" }], "name": "registerRetailer", "outputs": [], "stateMutability": "nonpayable", "type": "function" },

    {
        "inputs": [
            { "internalType": "uint256", "name": "id", "type": "uint256" },
            { "internalType": "address", "name": "newOwner", "type": "address" }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    { "inputs": [], "name": "admin", "outputs": [{ "internalType": "address", "name": "", "type": "address" }], "stateMutability": "view", "type": "function" },

    {
        "inputs": [{ "internalType": "uint256", "name": "id", "type": "uint256" }],
        "name": "getBatch",
        "outputs": [
            { "internalType": "string", "name": "product", "type": "string" },
            { "internalType": "uint256", "name": "qty", "type": "uint256" },
            { "internalType": "address", "name": "creator", "type": "address" },
            { "internalType": "address", "name": "owner", "type": "address" },
            { "internalType": "bool", "name": "inspected", "type": "bool" },
            { "internalType": "bool", "name": "passed", "type": "bool" }
        ],
        "stateMutability": "view",
        "type": "function"
    },

    {
        "inputs": [{ "internalType": "uint256", "name": "id", "type": "uint256" }],
        "name": "getSensorData",
        "outputs": [
            {
                "components": [
                    { "internalType": "int256", "name": "temperature", "type": "int256" },
                    { "internalType": "int256", "name": "humidity", "type": "int256" },
                    { "internalType": "string", "name": "location", "type": "string" },
                    { "internalType": "uint256", "name": "timestamp", "type": "uint256" }
                ],
                "internalType": "tuple[]",
                "name": "",
                "type": "tuple[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },

    {
        "inputs": [{ "internalType": "uint256", "name": "id", "type": "uint256" }],
        "name": "getTransferLog",
        "outputs": [
            {
                "components": [
                    { "internalType": "address", "name": "from", "type": "address" },
                    { "internalType": "address", "name": "to", "type": "address" },
                    { "internalType": "uint256", "name": "timestamp", "type": "uint256" }
                ],
                "internalType": "tuple[]",
                "name": "",
                "type": "tuple[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

// GLOBALS
let provider, signer, contract, userAccount;

// ===================== CONNECT WALLET =====================
document.getElementById("connectWalletBtn").onclick = async () => {
    try {
        await ethereum.request({ method: "eth_requestAccounts" });

        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
        userAccount = await signer.getAddress();

        document.getElementById("walletAddress").innerText = "Connected: " + userAccount;

    } catch (err) {
        alert("Wallet connection failed");
        console.error(err);
    }
};

// ===================== LOGIN =====================
document.getElementById("loginBtn").onclick = async () => {
    document.querySelectorAll(".panel").forEach(p => p.classList.add("hidden"));

    const role = document.getElementById("roleSelect").value;

    if (role === "admin") {
        let admin = await contract.admin();
        if (admin.toLowerCase() !== userAccount.toLowerCase())
            return alert("You are NOT admin");
        document.getElementById("adminPanel").classList.remove("hidden");
    }

    if (role === "producer") document.getElementById("producerPanel").classList.remove("hidden");
    if (role === "transporter") document.getElementById("transporterPanel").classList.remove("hidden");
    if (role === "distributor") document.getElementById("distributorPanel").classList.remove("hidden");
    if (role === "retailer") document.getElementById("retailerPanel").classList.remove("hidden");
    if (role === "customer") document.getElementById("customerPanel").classList.remove("hidden");
};

// ===================== ADMIN FUNCTIONS =====================
async function registerProducer() { await contract.registerProducer(producerAddress.value); alert("Producer registered!"); }
async function registerTransporter() { await contract.registerTransporter(transporterAddress.value); alert("Transporter registered!"); }
async function registerDistributor() { await contract.registerDistributor(distributorAddress.value); alert("Distributor registered!"); }
async function registerRetailer() { await contract.registerRetailer(retailerAddress.value); alert("Retailer registered!"); }

// ===================== PRODUCER =====================
async function createBatch() {
    await contract.createBatch(batchIdInput.value, productNameInput.value, quantityInput.value);
    alert("Batch Created!");
}

// ⭐ NEW: Producer Transfer
async function producerTransfer() {
    await contract.transferOwnership(prodBatchId.value, prodNewOwner.value);
    alert("Producer transferred ownership!");
}

// ===================== TRANSPORTER =====================
async function addSensorData() {
    await contract.addSensorData(transBatchId.value, tempInput.value, humidityInput.value, locationInput.value);
    alert("Sensor data added!");
}

// ⭐ NEW: Transporter Transfer
async function transporterTransfer() {
    await contract.transferOwnership(transNewBatchId.value, transNewOwner.value);
    alert("Transporter transferred ownership!");
}

// ===================== DISTRIBUTOR =====================
async function transferOwnership() {
    await contract.transferOwnership(distBatchId.value, distNewOwner.value);
    alert("Distributor transferred ownership!");
}

// ===================== RETAILER =====================
async function markArrival() {
    await contract.inspect(retBatchId.value, inspectionSelect.value === "true");
    alert("Inspection submitted!");
}

// ===================== CUSTOMER HISTORY =====================
async function viewHistory() {
    const id = custBatchId.value;
    const batch = await contract.getBatch(id);
    const sensors = await contract.getSensorData(id);
    const transfers = await contract.getTransferLog(id);

    productInfo.innerText = `
Product: ${batch.product}
Quantity: ${batch.qty}
Creator: ${batch.creator}
Owner: ${batch.owner}
Inspected: ${batch.inspected}
Passed: ${batch.passed}
`;

    sensorLog.innerText = sensors.map(s =>
        `Temp: ${s.temperature}°C, Humidity: ${s.humidity}%, Location: ${s.location}, Time: ${new Date(s.timestamp * 1000)}`
    ).join("\n---------------------\n");

    transferLog.innerText = transfers.map(t =>
        `FROM: ${t.from}\nTO: ${t.to}\nTIME: ${new Date(t.timestamp * 1000)}`
    ).join("\n--------------------\n");
}

// ===================== EXPORT JSON =====================
async function exportJSON() {
    const id = custBatchId.value;
    const batch = await contract.getBatch(id);
    const sensors = await contract.getSensorData(id);
    const transfers = await contract.getTransferLog(id);

    jsonOutput.innerText = JSON.stringify({
        batch, sensors, transfers
    }, null, 2);
}
