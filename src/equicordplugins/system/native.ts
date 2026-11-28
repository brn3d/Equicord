/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Discord rejects webhook posts that carry the client's Origin header
 * ("Invalid request origin", code 50067). Requests from the main process
 * have no Origin, so delivery has to happen here.
 */

export async function post(_: unknown, url: string, body: string) {
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body
    });

    return { status: response.status, body: await response.text() };
}
