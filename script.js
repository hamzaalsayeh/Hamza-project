const hotelData = {
    'France': [
        { name:'Paris Grand Hotel', image: "img/Paris-Grand-Hotel.jpg" , price:245, rating:9.2, desc:'Luxury 5-star in heart of Paris' },
        { name:'Louvre Palace Suites', image:"img/du-louvre.jpg", price:189, rating:8.9, desc:'Elegant suites near Louvre' },
        { name:'Eiffel Tower View', image:"img/eiffel-tower.jpg", price:320, rating:9.5, desc:'Breathtaking Eiffel Tower views' },
        { name:'Montmartre Boutique', image:"img/montmartre-boutique.jpg", price:165, rating:8.8, desc:'Artistic hotel in bohemian district' },
    ],
    'Italy': [
        { name:'Venice Grand Canal', image:"img/venice-grand-canal.jpg", price:287, rating:9.4, desc:'Iconic canal-view luxury hotel' },
        { name:'Rome Colosseum Suites', image:"img/Rome-Colosseum-Suites.jpg", price:234, rating:9.1, desc:'Ancient Rome luxury experience' },
        { name:'Florence Renaissance', image:"img/hotel-renaissance.jpg", price:198, rating:8.9, desc:'Art-filled boutique hotel' }, 
        
    ],
    'Spain': [
        { name:'Barcelona Gothic Quarter', image:"img/barcelona-quarter.jpg.", price:198, rating:9.0, desc:'Historic luxury in city center' },
        { name:'Madrid Royal Palace', image:"img/madrid-royal-palace.jpg", price:223, rating:8.9, desc:'Elegant hotel near Royal Palace' },
        { name:'Ibiza Beachfront', image:"img/ibiza-beachfront.jpg", price:289, rating:9.2, desc:'Party island luxury resort' },
       
    ],
    'Germany': [
        { name:'Berlin Brandenburg Gate', image:"img/Berlin-Brandenburg-Gate.jpg", price:189, rating:8.9, desc:'Central Berlin luxury hotel' },
        { name:'Munich Oktoberfest', image:"img/munich-oktoberfest.jpg", price:176, rating:8.7, desc:'Bavarian tradition meets luxury' },
        { name:'Hamburg Harbor View', image:"img/hamburg-harbor-view.jpg", price:203, rating:9.0, desc:'Maritime luxury experience' },
        
    ]
};

let currentSearch = {};
let currentHotel = {};

document.addEventListener('DOMContentLoaded', () => {
    const sel = document.getElementById('countrySelect');
    Object.keys(hotelData).forEach(c => {
        const opt = document.createElement('option');
        opt.value = c; opt.textContent = c;
        sel.appendChild(opt);
    });
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    document.getElementById('checkin').min = document.getElementById('checkin').value = today;
    document.getElementById('checkout').min = document.getElementById('checkout').value = tomorrow;
});

function searchHotels() {
    const country = document.getElementById('countrySelect').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests = document.getElementById('guests').value;
    if (!country) { alert('Please select a country'); return; }
    if (!checkin || !checkout) { alert('Please select dates'); return; }
    currentSearch = { country, checkin, checkout, guests };
    document.getElementById('loading').style.display = 'block';
    setTimeout(() => {
        document.getElementById('loading').style.display = 'none';
        const grid = document.getElementById('countriesGrid');
        document.getElementById('sectionTitle').textContent = 'Best Hotels in ' + country;
        grid.innerHTML = '';
        const div = document.createElement('div');
        div.className = 'country-card';
        div.innerHTML = `<div class="country-header"><div class="country-name">${country} — ${hotelData[country].length} Hotels</div></div>
            <div class="hotels-grid">${hotelData[country].map(h => `
           <div class="hotel-card">
    <div class="hotel-image">
        <img src="${h.image}" alt="${h.name}">
    </div>
                <div class="hotel-info">
                    <div class="hotel-name">${h.name}</div>
                    <div class="hotel-rating">⭐ ${h.rating}/10</div>
                    <div class="hotel-desc">${h.desc}</div>
                    <div class="hotel-price">€${h.price}/night</div>
                    <button class="book-btn" onclick="openModal('${h.name.replace(/'/g,"\\'")}','${country}',${h.price})">Book Now</button>
                </div>
            </div>`).join('')}</div>`;
        grid.appendChild(div);
        document.getElementById('countries').scrollIntoView({ behavior:'smooth' });
    }, 1200);
}

function openModal(name, country, price) {
    currentHotel = { name, price, country };
    document.getElementById('modalHotelName').textContent = name + ' — ' + country;
    document.getElementById('step1').style.display = 'block';
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step3').style.display = 'none';
    document.getElementById('bookingModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

function goToPayment() {
    const name = document.getElementById('customerName').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    if (!name || !email || !phone) { alert('Please fill all fields'); return; }
    if (!email.includes('@')) { alert('Invalid email'); return; }
    const nights = Math.max(1, Math.ceil((new Date(currentSearch.checkout) - new Date(currentSearch.checkin)) / 86400000));
    document.getElementById('summaryHotel').textContent = currentHotel.name;
    document.getElementById('summaryCheckin').textContent = currentSearch.checkin;
    document.getElementById('summaryCheckout').textContent = currentSearch.checkout;
    document.getElementById('summaryNights').textContent = nights + ' night(s)';
    document.getElementById('summaryTotal').textContent = '€' + (currentHotel.price * nights);
    document.getElementById('step1').style.display = 'none';
    document.getElementById('step2').style.display = 'block';
}

function goBack() {
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step1').style.display = 'block';
}

function switchTab(tab, btn) {
    document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.payment-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('panel-' + tab).classList.add('active');
}

function confirmPayment(method) {
    if (method === 'card') {
        const num = document.getElementById('cardNumber').value.replace(/\s/g,'');
        const name = document.getElementById('cardName').value.trim();
        const expiry = document.getElementById('cardExpiry').value;
        const cvv = document.getElementById('cardCVV').value;
        if (num.length < 16) { alert('Invalid card number'); return; }
        if (!name) { alert('Enter cardholder name'); return; }
        if (expiry.length < 5) { alert('Invalid expiry'); return; }
        if (cvv.length < 3) { alert('Invalid CVV'); return; }
    }
    if (method === 'paypal') {
        const email = document.getElementById('paypalEmail').value.trim();
        if (!email.includes('@')) { alert('Invalid PayPal email'); return; }
    }
    const nights = Math.max(1, Math.ceil((new Date(currentSearch.checkout) - new Date(currentSearch.checkin)) / 86400000));
    const total = currentHotel.price * nights;
    const guestName = document.getElementById('customerName').value;
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step3').style.display = 'block';
    document.getElementById('successMsg').textContent =
        `Thank you ${guestName}! ${currentHotel.name} confirmed for ${nights} night(s). Total: €${total}`;
}

function formatCard(input) {
    let v = input.value.replace(/\D/g,'').substring(0,16);
    input.value = v.replace(/(.{4})/g,'$1 ').trim();
}

function formatExpiry(input) {
    let v = input.value.replace(/\D/g,'').substring(0,4);
    if (v.length >= 2) v = v.slice(0,2) + '/' + v.slice(2);
    input.value = v;
}

window.onclick = e => { if (e.target === document.getElementById('bookingModal')) closeModal(); };