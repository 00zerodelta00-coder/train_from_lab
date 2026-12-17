const API_URL = import.meta.env.VITE_API_URL

async function request(endpoint, options = {}) {
    let response


    try {
        response = await fetch(`${API_URL}${endpoint}`, {
            headers: { 'Content-Type': 'application/json' },
            ...options
        })
    }
    catch {
        throw new Error('Ошибка сервера')
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || response.status)
    }

    if (response.status === 204) {
        return null
    }

    return response.json()
}

export function getRecipients() {
    return request('/recipients')
}

export function getRecipientById(id) {
    return request(`/recipients/${id}`)
}

export function delRecipient(id) {
    return request(`/recipients/${id}`, {
        method: 'DELETE'
    })
}

export function UpdateRecipient(id, data) {
    return request(`/recipients/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
}

export function AddRecipient(data) {
    return request(`/recipients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
}

export function getGifts() {
    return request('/gifts')
}

export function getGiftById(id) {
    return request(`/gifts/${id}`)
}

export function delGift(id) {
    return request(`/gifts/${id}`, {
        method: 'DELETE'
    })
}

export function UpdateGifts(id, data) {
    return request(`/gifts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
}

export function AddGift(data) {
    return request(`/gifts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
}

export function geetGiftByRecipient(recipientId){
    return request(`/gifts?recipientId=${recipientId}`)
}