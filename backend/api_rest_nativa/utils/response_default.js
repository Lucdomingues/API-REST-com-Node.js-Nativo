const contentType = {
    json: { "content-type": "application/json" },
    text: { "content-type": "text/plain"},
    html: { "content-type": "text/html" }
};

const responseJson = (status, message ) => {
    const messageString = JSON.stringify(message);

    return { status, messageString };
};

module.exports = {
    contentType,
    responseJson
};