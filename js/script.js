// ============================================
//   MULTICLOUD PLATFORM — COMPLETE JAVASCRIPT
// ============================================

// ---- SCROLL PROGRESS BAR ----
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    document.getElementById('scrollProgress').style.width = progress + '%';

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (scrollTop > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // Back to top button
    const backBtn = document.getElementById('backToTop');
    if (scrollTop > 400) backBtn.classList.add('visible');
    else backBtn.classList.remove('visible');

    // Animate stats when in view
    animateStatsOnScroll();
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- DARK / LIGHT THEME TOGGLE ----
const themeToggle = document.getElementById('themeToggle');
let isDark = true;

themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggle.querySelector('.theme-icon').textContent = isDark ? '☀️' : '🌙';
});

// ---- MOBILE MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});

function closeMobile() {
    mobileMenu.classList.remove('open');
}

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
    }
});

// ---- TYPING ANIMATION ----
const phrases = ['All Clouds.', 'Zero Lock-in.', 'One Interface.', 'Pure Power.'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typingText');

function type() {
    const current = phrases[phraseIndex];
    if (!typingEl) return;

    if (isDeleting) {
        typingEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 60 : 100;

    if (!isDeleting && charIndex === current.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 300;
    }

    setTimeout(type, speed);
}

setTimeout(type, 1000);

// ---- ANIMATED STATS COUNTER ----
let statsAnimated = false;

function animateStatsOnScroll() {
    if (statsAnimated) return;
    const statsSection = document.querySelector('.hero-stats');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
        statsAnimated = true;
        animateStats();
    }
}

function animateStats() {
    const statNums = document.querySelectorAll('.stat-num');
    statNums.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = Math.floor(current);
        }, 16);
    });
}

// ---- SMOOTH SCROLLING ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ---- CLOUD SERVICES DATA ----
const servicesData = {
    compute: {
        headers: ['Service Type', 'AWS', 'Azure', 'GCP'],
        rows: [
            ['Virtual Machines', 'EC2', 'Virtual Machines', 'Compute Engine'],
            ['Serverless', 'Lambda', 'Azure Functions', 'Cloud Functions'],
            ['Containers', 'ECS / EKS', 'AKS / ACI', 'GKE / Cloud Run'],
            ['Auto Scaling', 'Auto Scaling Groups', 'VM Scale Sets', 'Managed Instance Groups'],
            ['Batch Processing', 'AWS Batch', 'Azure Batch', 'Cloud Batch'],
            ['GPU Instances', 'P3 / G4', 'NC / NV Series', 'A100 / T4'],
            ['Spot Instances', 'Spot Instances', 'Spot VMs', 'Preemptible VMs'],
        ]
    },
    storage: {
        headers: ['Service Type', 'AWS', 'Azure', 'GCP'],
        rows: [
            ['Object Storage', 'S3', 'Blob Storage', 'Cloud Storage'],
            ['Block Storage', 'EBS', 'Azure Disk', 'Persistent Disk'],
            ['File Storage', 'EFS / FSx', 'Azure Files', 'Filestore'],
            ['Archive Storage', 'S3 Glacier', 'Archive Storage', 'Coldline Storage'],
            ['Data Transfer', 'AWS DataSync', 'Azure Data Box', 'Transfer Service'],
            ['CDN', 'CloudFront', 'Azure CDN', 'Cloud CDN'],
            ['Backup', 'AWS Backup', 'Azure Backup', 'Cloud Backup'],
        ]
    },
    database: {
        headers: ['Service Type', 'AWS', 'Azure', 'GCP'],
        rows: [
            ['Relational DB', 'RDS', 'Azure SQL', 'Cloud SQL'],
            ['NoSQL', 'DynamoDB', 'Cosmos DB', 'Firestore / Bigtable'],
            ['In-Memory Cache', 'ElastiCache', 'Azure Cache', 'Memorystore'],
            ['Data Warehouse', 'Redshift', 'Synapse Analytics', 'BigQuery'],
            ['Graph DB', 'Neptune', 'Cosmos DB (Gremlin)', 'Not Native'],
            ['Time Series', 'Timestream', 'Time Series Insights', 'Cloud Bigtable'],
            ['Database Migration', 'DMS', 'Database Migration', 'Database Migration'],
        ]
    },
    networking: {
        headers: ['Service Type', 'AWS', 'Azure', 'GCP'],
        rows: [
            ['Virtual Network', 'VPC', 'Virtual Network (VNet)', 'VPC'],
            ['Firewall', 'Security Groups / NACL', 'NSG / Azure Firewall', 'Firewall Rules'],
            ['DNS', 'Route 53', 'Azure DNS', 'Cloud DNS'],
            ['Load Balancer', 'ELB / ALB / NLB', 'Azure Load Balancer', 'Cloud Load Balancing'],
            ['VPN', 'Site-to-Site VPN', 'VPN Gateway', 'Cloud VPN'],
            ['Private Connection', 'Direct Connect', 'ExpressRoute', 'Cloud Interconnect'],
            ['NAT Gateway', 'NAT Gateway', 'NAT Gateway', 'Cloud NAT'],
        ]
    },
    security: {
        headers: ['Service Type', 'AWS', 'Azure', 'GCP'],
        rows: [
            ['Identity & Access', 'IAM', 'Entra ID (AAD)', 'Cloud IAM'],
            ['Key Management', 'KMS', 'Key Vault', 'Cloud KMS'],
            ['Secrets Manager', 'Secrets Manager', 'Key Vault Secrets', 'Secret Manager'],
            ['WAF', 'AWS WAF', 'Azure WAF', 'Cloud Armor'],
            ['DDoS Protection', 'AWS Shield', 'Azure DDoS', 'Cloud Armor'],
            ['Security Center', 'Security Hub', 'Microsoft Defender', 'Security Command Center'],
            ['Compliance', 'AWS Artifact', 'Compliance Manager', 'Compliance Reports'],
        ]
    },
    ai: {
        headers: ['Service Type', 'AWS', 'Azure', 'GCP'],
        rows: [
            ['Machine Learning', 'SageMaker', 'Azure ML', 'Vertex AI'],
            ['Vision AI', 'Rekognition', 'Computer Vision', 'Vision AI'],
            ['Natural Language', 'Comprehend', 'Language Service', 'Natural Language AI'],
            ['Translation', 'Translate', 'Translator', 'Translation AI'],
            ['Speech to Text', 'Transcribe', 'Speech Service', 'Speech-to-Text'],
            ['Chatbots', 'Lex', 'Azure Bot Service', 'Dialogflow'],
            ['LLM / GenAI', 'Bedrock', 'Azure OpenAI', 'Gemini API'],
        ]
    }
};

// Render service table
function renderServiceTable(tab) {
    const data = servicesData[tab];
    const content = document.getElementById('serviceContent');
    if (!content || !data) return;

    let html = '<table class="service-table"><thead><tr>';
    data.headers.forEach((h, i) => {
        const cls = i === 1 ? 'aws-th' : i === 2 ? 'azure-th' : i === 3 ? 'gcp-th' : '';
        html += `<th class="${cls}">${h}</th>`;
    });
    html += '</tr></thead><tbody>';

    data.rows.forEach(row => {
        html += '<tr>';
        row.forEach((cell, i) => {
            if (i === 0) {
                html += `<td>${cell}</td>`;
            } else {
                const cls = i === 1 ? 'aws-badge' : i === 2 ? 'azure-badge' : 'gcp-badge';
                html += `<td><span class="svc-badge ${cls}">${cell}</span></td>`;
            }
        });
        html += '</tr>';
    });

    html += '</tbody></table>';
    content.innerHTML = html;
}

// Service tab switching
document.querySelectorAll('.stab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.stab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        renderServiceTable(this.getAttribute('data-tab'));
    });
});

// Initialize with compute tab
renderServiceTable('compute');

// ---- COST CALCULATION DATA ----
const costData = {
    aws: {
        '1-1': { type: 't3.micro', cost: 7.50 },
        '2-4': { type: 't3.small', cost: 15.00 },
        '2-8': { type: 't3.medium', cost: 30.00 },
        '4-16': { type: 't3.large', cost: 60.00 },
        '8-32': { type: 't3.xlarge', cost: 120.00 }
    },
    azure: {
        '1-1': { type: 'B1s', cost: 8.50 },
        '2-4': { type: 'B2s', cost: 16.00 },
        '2-8': { type: 'B2ms', cost: 32.00 },
        '4-16': { type: 'B4ms', cost: 64.00 },
        '8-32': { type: 'B8ms', cost: 128.00 }
    },
    gcp: {
        '1-1': { type: 'e2-micro', cost: 7.00 },
        '2-4': { type: 'e2-small', cost: 14.50 },
        '2-8': { type: 'e2-medium', cost: 29.00 },
        '4-16': { type: 'e2-standard-4', cost: 58.00 },
        '8-32': { type: 'e2-standard-8', cost: 116.00 }
    }
};

const badgeColors = { aws: '#ff9900', azure: '#0ea5e9', gcp: '#34d399' };

function getInstanceData(provider, cpu, ram) {
    const data = costData[provider];
    let result = data['2-4'];
    for (const key of Object.keys(data)) {
        const [kCpu, kRam] = key.split('-').map(Number);
        if (cpu <= kCpu && ram <= kRam) { result = data[key]; break; }
    }
    return result;
}

// ---- CALCULATOR ----
let activeProvider = 'aws';

document.querySelectorAll('.ppill').forEach(pill => {
    pill.addEventListener('click', function() {
        document.querySelectorAll('.ppill').forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        activeProvider = this.getAttribute('data-provider');
        updateCalculator();
    });
});

document.getElementById('calcCpu')?.addEventListener('input', function() {
    document.getElementById('cpuVal').textContent = this.value;
    updateCalculator();
});

document.getElementById('calcRam')?.addEventListener('input', function() {
    document.getElementById('ramVal').textContent = this.value;
    updateCalculator();
});

document.getElementById('calcRegion')?.addEventListener('change', updateCalculator);
document.getElementById('calcOS')?.addEventListener('change', updateCalculator);

function updateCalculator() {
    const cpu = parseInt(document.getElementById('calcCpu')?.value || 2);
    const ram = parseInt(document.getElementById('calcRam')?.value || 4);
    const instance = getInstanceData(activeProvider, cpu, ram);

    const monthly = instance.cost;
    const hourly = monthly / 730;
    const daily = hourly * 24;
    const yearly = monthly * 12;

    // Update display
    const badge = document.getElementById('resultBadge');
    const instanceEl = document.getElementById('resultInstance');
    if (badge) {
        badge.textContent = activeProvider.toUpperCase();
        badge.style.background = badgeColors[activeProvider];
    }
    if (instanceEl) instanceEl.textContent = instance.type;

    document.getElementById('costAmount').textContent = Math.round(monthly);
    document.getElementById('cbHourly').textContent = `$${hourly.toFixed(4)}`;
    document.getElementById('cbDaily').textContent = `$${daily.toFixed(2)}`;
    document.getElementById('cbMonthly').textContent = `$${monthly.toFixed(2)}`;
    document.getElementById('cbYearly').textContent = `$${yearly.toFixed(2)}`;

    // Savings tip
    const allCosts = Object.keys(costData).map(p => ({
        provider: p, cost: getInstanceData(p, cpu, ram).cost
    }));
    const cheapest = allCosts.reduce((a, b) => a.cost < b.cost ? a : b);
    const tipEl = document.getElementById('savingsTip');
    if (tipEl) {
        if (cheapest.provider !== activeProvider) {
            const saving = (monthly - cheapest.cost).toFixed(2);
            const pName = cheapest.provider.toUpperCase();
            tipEl.innerHTML = `💡 ${pName} is <strong>$${saving} cheaper</strong> for this configuration`;
            tipEl.style.display = 'block';
        } else {
            tipEl.innerHTML = `✅ You're already on the <strong>cheapest option</strong> for this config!`;
        }
    }
}

// Initialize calculator
updateCalculator();

// ---- COMPARISON TOOL ----
function runComparison() {
    const cpu = parseInt(document.getElementById('cmpCpu')?.value || 2);
    const ram = parseInt(document.getElementById('cmpRam')?.value || 4);
    const container = document.getElementById('compareResults');
    if (!container) return;

    const providers = [
        { id: 'aws', name: 'Amazon AWS', emoji: '🟠' },
        { id: 'azure', name: 'Microsoft Azure', emoji: '🔵' },
        { id: 'gcp', name: 'Google Cloud', emoji: '🟢' }
    ];

    const results = providers.map(p => ({
        ...p,
        instance: getInstanceData(p.id, cpu, ram),
    }));

    const cheapest = results.reduce((a, b) => a.instance.cost < b.instance.cost ? a : b);

    container.innerHTML = results.map(r => {
        const isBest = r.id === cheapest.id;
        return `
        <div class="cmp-card ${isBest ? 'best-value' : ''}">
            ${isBest ? '<div class="best-tag">💰 Best Value</div>' : ''}
            <div class="cmp-logo ${r.id}-logo" style="margin-top: ${isBest ? '1.5rem' : '0'}">
                ${r.emoji}
            </div>
            <div class="cmp-name">${r.name}</div>
            <div class="cmp-instance">${r.instance.type}</div>
            <div class="cmp-price ${r.id}-price">$${r.instance.cost.toFixed(2)}</div>
            <div class="cmp-period">per month</div>
            <div class="cmp-yearly">$${(r.instance.cost * 12).toFixed(2)} / year</div>
        </div>
        `;
    }).join('');
}

// ---- DEMO TERMINAL ----
const demoOutputs = {
    help: [
        { type: 'cmd', text: 'python cli.py --help' },
        { type: 'out', text: 'Usage: cli.py [OPTIONS] COMMAND [ARGS]...' },
        { type: 'out', text: '' },
        { type: 'info', text: '  Multi-Cloud Infrastructure Platform CLI' },
        { type: 'out', text: '' },
        { type: 'out', text: 'Commands:' },
        { type: 'success', text: '  create    Create a new virtual machine' },
        { type: 'success', text: '  destroy   Destroy all infrastructure' },
        { type: 'success', text: '  estimate  Estimate cost for config' },
        { type: 'success', text: '  status    Show current infrastructure' },
        { type: 'success', text: '  regions   List available regions' },
    ],
    estimate: [
        { type: 'cmd', text: 'python cli.py estimate --cpu 2 --ram 4' },
        { type: 'out', text: '' },
        { type: 'out', text: '============================================================' },
        { type: 'info', text: '  💰 Cost Estimation - AWS' },
        { type: 'out', text: '============================================================' },
        { type: 'out', text: '' },
        { type: 'out', text: '   CPU:           2 cores' },
        { type: 'out', text: '   RAM:           4 GB' },
        { type: 'info', text: '   Instance Type: t3.small' },
        { type: 'out', text: '' },
        { type: 'out', text: '   Hourly:  $0.0205' },
        { type: 'out', text: '   Monthly: $15.00' },
        { type: 'success', text: '   Yearly:  $180.00' },
    ],
    preview: [
        { type: 'cmd', text: 'python cli.py create --name demo-vm --cpu 2 --ram 4 --preview' },
        { type: 'out', text: '' },
        { type: 'out', text: '============================================================' },
        { type: 'info', text: '  Multi-Cloud Platform - VM Creation' },
        { type: 'out', text: '============================================================' },
        { type: 'out', text: '' },
        { type: 'out', text: '📋 Configuration:' },
        { type: 'out', text: '   Name:          demo-vm' },
        { type: 'out', text: '   Provider:      AWS' },
        { type: 'out', text: '   Region:        us-east-1' },
        { type: 'info', text: '   Instance Type: t3.small' },
        { type: 'out', text: '   Monthly Cost:  $15.00' },
        { type: 'out', text: '' },
        { type: 'warn', text: '👁️  Preview mode - no resources created' },
    ],
    create: [
        { type: 'cmd', text: 'python cli.py create --name prod-vm --cpu 2 --ram 4' },
        { type: 'out', text: '' },
        { type: 'info', text: '🚀 Creating prod-vm on AWS...' },
        { type: 'out', text: '   Instance Type: t3.small' },
        { type: 'out', text: '   Monthly Cost:  $15.00' },
        { type: 'out', text: '' },
        { type: 'out', text: 'Running terraform init...' },
        { type: 'out', text: 'Terraform has been successfully initialized!' },
        { type: 'out', text: '' },
        { type: 'out', text: 'Running terraform apply...' },
        { type: 'out', text: 'aws_instance.prod-vm: Creating...' },
        { type: 'out', text: 'aws_instance.prod-vm: Still creating... [10s elapsed]' },
        { type: 'out', text: 'aws_instance.prod-vm: Creation complete after 35s' },
        { type: 'out', text: '' },
        { type: 'success', text: '✅ VM Created Successfully!' },
        { type: 'success', text: '   Instance ID: i-0abc123def456' },
        { type: 'success', text: '   Public IP:   54.123.45.67' },
    ],
    status: [
        { type: 'cmd', text: 'python cli.py status' },
        { type: 'out', text: '' },
        { type: 'out', text: '============================================================' },
        { type: 'info', text: '  📊 Infrastructure Status' },
        { type: 'out', text: '============================================================' },
        { type: 'out', text: '' },
        { type: 'out', text: '   Instance Id     i-0abc123def456' },
        { type: 'success', text: '   Instance Ip     54.123.45.67' },
        { type: 'out', text: '   Instance Type   t3.small' },
        { type: 'out', text: '' },
        { type: 'out', text: '============================================================' },
    ],
    regions: [
        { type: 'cmd', text: 'python cli.py regions --provider aws' },
        { type: 'out', text: '' },
        { type: 'out', text: '============================================================' },
        { type: 'info', text: '  📍 Available Regions - AWS' },
        { type: 'out', text: '============================================================' },
        { type: 'out', text: '' },
        { type: 'success', text: '   us-east-1        N. Virginia' },
        { type: 'success', text: '   us-east-2        Ohio' },
        { type: 'out', text: '   us-west-1        N. California' },
        { type: 'out', text: '   us-west-2        Oregon' },
        { type: 'out', text: '   eu-west-1        Ireland' },
        { type: 'out', text: '   eu-central-1     Frankfurt' },
        { type: 'out', text: '   ap-south-1       Mumbai' },
        { type: 'out', text: '   ap-southeast-1   Singapore' },
    ]
};

function runDemo(type) {
    // Update active button
    document.querySelectorAll('.dcmd').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-cmd') === type);
    });

    const terminal = document.getElementById('demoTerminal');
    if (!terminal) return;

    const lines = demoOutputs[type] || [];
    terminal.innerHTML = '';

    lines.forEach((line, i) => {
        setTimeout(() => {
            const div = document.createElement('div');
            if (line.type === 'cmd') {
                div.className = 'dt-line';
                div.innerHTML = `<span class="dt-prompt">$</span> <span class="dt-cmd">${line.text}</span>`;
            } else {
                div.className = `dt-out${line.type !== 'out' ? ' dt-' + line.type : ''}`;
                div.textContent = line.text;
            }
            terminal.appendChild(div);
            terminal.scrollTop = terminal.scrollHeight;
        }, i * 80);
    });
}

// Initialize demo
runDemo('help');

// ---- FAQ ACCORDION ----
function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

    // Open clicked if it was closed
    if (!isOpen) item.classList.add('open');
}

// ---- INTERSECTION OBSERVER FOR ANIMATIONS ----
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to cards
document.querySelectorAll('.feature-card, .tech-card, .rm-item, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

console.log('%c MultiCloud Platform 🚀', 'color: #6c8eff; font-size: 16px; font-weight: bold;');
console.log('%c Built with Python + Terraform + AWS', 'color: #10d9a0; font-size: 12px;');
