
export const sendChatMessageToServer = async (message: string): Promise<string> => {
    try {
        const response = await fetch('/api/chat/ask', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message }),
        });

        if (!response.ok) {
            throw new Error(`Server responded with status: ${response.status}`);
        }

        const data = await response.json();
        return data.response;

    } catch (error) {
        console.error("Error sending chat message:", error);
        throw error; // Re-throw to be handled by the component
    }
};
