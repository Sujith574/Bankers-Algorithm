/**
 * Banker's Algorithm Service
 */

const calculateNeed = (max, allocation) => {
    return max.map((row, i) => 
        row.map((val, j) => val - allocation[i][j])
    );
};

const checkSafety = (available, max, allocation) => {
    const n = max.length;
    const m = available.length;
    const need = calculateNeed(max, allocation);
    
    const finish = Array(n).fill(false);
    const work = [...available];
    const sequence = [];
    const steps = [];

    let count = 0;
    while (count < n) {
        let found = false;
        for (let i = 0; i < n; i++) {
            if (!finish[i]) {
                let canAllocate = true;
                for (let j = 0; j < m; j++) {
                    if (need[i][j] > work[j]) {
                        canAllocate = false;
                        break;
                    }
                }

                if (canAllocate) {
                    const beforeWork = [...work];
                    for (let k = 0; k < m; k++) {
                        work[k] += allocation[i][k];
                    }
                    
                    finish[i] = true;
                    sequence.push(`P${i}`);
                    steps.push({
                        process: `P${i}`,
                        workBefore: beforeWork,
                        allocation: allocation[i],
                        workAfter: [...work],
                        message: `Process P${i} granted. Resources released.`
                    });
                    
                    found = true;
                    count++;
                }
            }
        }

        if (!found) break;
    }

    const safe = count === n;
    return {
        safe,
        sequence: safe ? sequence : [],
        steps,
        message: safe ? "System is in a safe state." : "System is in an unsafe state!"
    };
};

const handleRequest = (processIdx, request, available, max, allocation) => {
    const m = available.length;
    const need = calculateNeed(max, allocation);

    // Check against need
    for (let j = 0; j < m; j++) {
        if (request[j] > need[processIdx][j]) {
            return { error: "Request exceeds maximum claim." };
        }
    }

    // Check against available
    for (let j = 0; j < m; j++) {
        if (request[j] > available[j]) {
            return { error: "Resources not available (Process must wait)." };
        }
    }

    // Pretend to allocate
    const newAvailable = available.map((val, j) => val - request[j]);
    const newAllocation = allocation.map((row, i) => 
        i === processIdx ? row.map((val, j) => val + request[j]) : [...row]
    );

    const safetyResult = checkSafety(newAvailable, max, newAllocation);
    
    if (safetyResult.safe) {
        return {
            success: true,
            newState: {
                available: newAvailable,
                allocation: newAllocation,
                need: calculateNeed(max, newAllocation)
            },
            safetyResult
        };
    } else {
        return {
            success: false,
            message: "Request denied. State would be unsafe.",
            safetyResult
        };
    }
};

module.exports = {
    calculateNeed,
    checkSafety,
    handleRequest
};
