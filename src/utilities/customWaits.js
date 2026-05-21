const smartWaitForElement = async (locator, options = {}) => {
    const { timeout = 10000, description = 'element' } = options;
    const maxRetries = 2;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            console.log(`[WAIT] Attempt ${attempt}/${maxRetries} - Waiting for ${description} (timeout: ${timeout}ms)`);
            await locator.waitFor({ state: 'visible', timeout });
            console.log(`[WAIT] ✓ ${description} is now visible`);
            return locator;
        } catch (error) {
            console.log(`[WAIT] ✗ Attempt ${attempt} failed: ${error.message}`);

            if (attempt === maxRetries) {
                const errorMsg = `Failed to find ${description} after ${maxRetries} retries within ${timeout}ms`;
                console.log(`[WAIT] ERROR: ${errorMsg}`);
                throw new Error(errorMsg);
            }
        }
    }
};

module.exports = { smartWaitForElement };
