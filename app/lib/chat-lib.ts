
export type Message = {
    role: string,
    text?: string,
}

export async function sendMessage(messages: Message[]) {
    const response = await fetch('/chat/chat', {
        method:"POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({messages}),
        cache:'no-cache'
    });
    // console.log(textMessage);
    return response;
}