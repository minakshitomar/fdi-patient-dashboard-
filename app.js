class PatientDashboard {
    constructor() {
        this.patients = [];
        this.bpChart = null;
        this.init();
    }

    init() {
        document.getElementById('retryBtn')?.addEventListener('click', () => this.loadPatientData());
        this.loadPatientData();
    }

    async loadPatientData() {
        try {
            this.showLoading();
            const patients = await apiClient.getPatients();
            this.patients = Array.isArray(patients) ? patients : [];
            this.renderPatientList(this.patients);

            const jessica = this.patients.find(p => p.name === 'Jessica Taylor');
            if (!jessica) throw new Error('Jessica Taylor not found in patient database');

            this.selectPatient(jessica);
        } catch (err) {
            this.showError(err.message);
        }
    }

    renderPatientList(patients) {
        const list = document.getElementById('patientList');
        list.innerHTML = '';
        patients.forEach(p => {
            const btn = document.createElement('button');
            btn.className = 'patient-item';
            btn.innerHTML = `
                ${p.profile_picture
                    ? `<img src="${p.profile_picture}" alt="${p.name}" class="patient-item-avatar" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                       <div class="patient-item-avatar-fallback" style="display:none">${this.initials(p.name)}</div>`
                    : `<div class="patient-item-avatar-fallback">${this.initials(p.name)}</div>`
                }
                <div class="patient-item-info">
                    <div class="patient-item-name">${p.name}</div>
                    <div class="patient-item-meta">${p.gender}, ${p.age}</div>
                </div>
                <span class="patient-item-more">⋯</span>
            `;
            btn.addEventListener('click', () => {
                document.querySelectorAll('.patient-item').forEach(el => el.classList.remove('active'));
                btn.classList.add('active');
                this.selectPatient(p);
            });
            if (p.name === 'Jessica Taylor') btn.classList.add('active');
            list.appendChild(btn);
        });
    }

    selectPatient(patient) {
        this.renderProfile(patient);
        this.renderVitals(patient);
        this.renderChart(patient.diagnosis_history || []);
        this.renderDiagnostics(patient.diagnostic_list || []);
        this.renderLabResults(patient.lab_results || []);
        this.showDashboard();
    }

    renderProfile(p) {
        const card = document.getElementById('patientProfile');
        card.style.display = 'flex';

        const avatar = document.getElementById('patientAvatar');
        const initEl = document.getElementById('patientInitials');
        if (p.profile_picture) {
            avatar.src = p.profile_picture;
            avatar.alt = p.name;
            avatar.style.display = 'block';
            initEl.style.display = 'none';
            avatar.onerror = () => { avatar.style.display = 'none'; initEl.style.display = 'flex'; };
        } else {
            avatar.style.display = 'none';
            initEl.style.display = 'flex';
            initEl.textContent = this.initials(p.name);
        }

        document.getElementById('patientName').textContent = p.name;
        document.getElementById('patientDOB').textContent = p.date_of_birth || '--';
        document.getElementById('patientGender').textContent = p.gender || '--';
        document.getElementById('patientPhone').textContent = p.phone_number || '--';
        document.getElementById('patientEmergency').textContent = p.emergency_contact || '--';
        document.getElementById('patientInsurance').textContent = p.insurance_type || '--';
    }

    renderVitals(patient) {
        const latest = (patient.diagnosis_history || [])[0] || {};
        const bp = latest.blood_pressure || {};

        const rr = latest.respiratory_rate?.value ?? '--';
        const temp = latest.temperature?.value ?? '--';
        const hr = latest.heart_rate?.value ?? '--';

        document.getElementById('currentRR').textContent = rr !== '--' ? `${rr} bpm` : '--';
        document.getElementById('rrStatus').textContent = latest.respiratory_rate?.levels || '';
        document.getElementById('currentTemp').textContent = temp !== '--' ? `${temp}°F` : '--';
        document.getElementById('tempStatus').textContent = latest.temperature?.levels || '';
        document.getElementById('currentHeartRate').textContent = hr !== '--' ? `${hr} bpm` : '--';
        document.getElementById('hrStatus').textContent = latest.heart_rate?.levels || '';

        // BP stats
        const sys = bp.systolic?.value ?? '--';
        const dia = bp.diastolic?.value ?? '--';
        document.getElementById('avgSystolic').textContent = sys;
        document.getElementById('systolicLevel').textContent = bp.systolic?.levels || '';
        document.getElementById('avgDiastolic').textContent = dia;
        document.getElementById('diastolicLevel').textContent = bp.diastolic?.levels || '';
    }

    renderChart(history) {
        const ctx = document.getElementById('bpChart');
        if (!ctx) return;

        const readings = [...history].reverse().slice(-6);
        const labels = readings.map(r => `${r.month?.slice(0,3)} ${r.year}`);
        const systolic = readings.map(r => r.blood_pressure?.systolic?.value || 0);
        const diastolic = readings.map(r => r.blood_pressure?.diastolic?.value || 0);

        if (this.bpChart) this.bpChart.destroy();

        this.bpChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [
                    {
                        label: 'Systolic',
                        data: systolic,
                        borderColor: '#C26EB4',
                        backgroundColor: 'rgba(194,110,180,0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: '#C26EB4',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        fill: false
                    },
                    {
                        label: 'Diastolic',
                        data: diastolic,
                        borderColor: '#7DBFDE',
                        backgroundColor: 'rgba(125,191,222,0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: '#7DBFDE',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        min: 60, max: 180,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { size: 11 } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 11 } }
                    }
                }
            }
        });
    }

    renderDiagnostics(list) {
        const tbody = document.getElementById('diagnosticHistory');
        tbody.innerHTML = '';
        if (!list.length) {
            tbody.innerHTML = '<tr><td colspan="3" style="padding:16px;color:#707070">No diagnostic data</td></tr>';
            return;
        }
        list.forEach(item => {
            const statusClass = this.statusClass(item.status);
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight:600">${item.name || '--'}</td>
                <td style="color:#707070">${item.description || '--'}</td>
                <td><span class="status-badge ${statusClass}">${item.status || '--'}</span></td>
            `;
            tbody.appendChild(tr);
        });
    }

    renderLabResults(results) {
        const ul = document.getElementById('labResults');
        const section = document.getElementById('labSection');
        ul.innerHTML = '';
        if (!results.length) { section.style.display = 'none'; return; }
        section.style.display = 'block';
        results.forEach(r => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${typeof r === 'string' ? r : r.name || r}</span>
                <button class="lab-download" title="Download">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                </button>
            `;
            ul.appendChild(li);
        });
    }

    statusClass(status) {
        if (!status) return '';
        const s = status.toLowerCase();
        if (s.includes('active') || s.includes('treating')) return 'active';
        if (s.includes('cured')) return 'cured';
        if (s.includes('observation')) return 'observation';
        if (s.includes('untreated')) return 'untreated';
        if (s.includes('inactive')) return 'inactive';
        return '';
    }

    initials(name) {
        return (name || '').split(' ').filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    }

    showLoading() {
        document.getElementById('loadingState').style.display = 'flex';
        document.getElementById('errorState').style.display = 'none';
        document.getElementById('dashboardContent').style.display = 'none';
    }

    showDashboard() {
        document.getElementById('loadingState').style.display = 'none';
        document.getElementById('errorState').style.display = 'none';
        document.getElementById('dashboardContent').style.display = 'contents';
    }

    showError(msg) {
        document.getElementById('loadingState').style.display = 'none';
        document.getElementById('errorState').style.display = 'block';
        document.getElementById('dashboardContent').style.display = 'none';
        document.getElementById('errorMessage').textContent = `Error: ${msg}`;
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new PatientDashboard());
} else {
    new PatientDashboard();
}
