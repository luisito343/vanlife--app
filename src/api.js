export default async function getVans() {
    const response = await fetch('/api/vans');
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data.vans;
}

export async function getHostVanById(id) {
    const res = await fetch(`/api/host/vans/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const fetchedVan = Array.isArray(data.vans)
                    ? data.vans[0]
                    : data.van || null;
    if (!fetchedVan) throw new Error("Van not found");
    return fetchedVan;
}

export async function loginUser(email, password) {
    const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    
    if (!data.user) throw new Error(data.message);

    return data;
}