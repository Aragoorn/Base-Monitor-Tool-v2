import { JsonRpcProvider, formatUnits } from "ethers";

// Base Mainnet RPC URL (Using a public RPC)
const BASE_RPC_URL = "https://mainnet.base.org";
const provider = new JsonRpcProvider(BASE_RPC_URL);

async function monitorBaseNetwork() {
    console.log("=== Starting Base Gas & Network Monitor ===");
    
    // 1. Monitor Gas Fees every 10 seconds
    setInterval(async () => {
        try {
            const feeData = await provider.getFeeData();
            if (feeData.gasPrice) {
                const gasInGwei = formatUnits(feeData.gasPrice, "gwei");
                console.log(`[GAS INFO] Current Base Gas Price: ${parseFloat(gasInGwei).toFixed(4)} Gwei`);
            }
        } catch (error) {
            console.error("Error fetching gas data:", error);
        }
    }, 10000);

    // 2. Monitor New Blocks and Transaction Count
    provider.on("block", async (blockNumber: number) => {
        try {
            const block = await provider.getBlock(blockNumber);
            if (block) {
                console.log(`\n--------------------------------------------`);
                console.log(`[NEW BLOCK] Block #${blockNumber} mined successfully!`);
                console.log(`[TX COUNT] Transactions in this block: ${block.transactions.length}`);
                console.log(`[TIMESTAMP] Mined at: ${new Date(block.timestamp * 1000).toLocaleTimeString()}`);
                console.log(`--------------------------------------------`);
            }
        } catch (error) {
            console.error(`Error fetching block ${blockNumber}:`, error);
        }
    });
}

monitorBaseNetwork().catch((error) => {
    console.error("Critical error in monitor:", error);
});