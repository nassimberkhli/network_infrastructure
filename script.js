// SPA Router and Content Manager
class SPARouter {
    constructor() {
        this.routes = {
            'home': this.renderHome,
            'project': this.renderProject,
            'documentation': this.renderDocumentation,
            'challenges': this.renderChallenges,
            'contact': this.renderContact
        };
        
        this.currentRoute = 'home';
        this.app = document.getElementById('app');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.loading = document.getElementById('loading');
        
        this.init();
    }
    
    init() {
        // Hide loading screen after initial load
        setTimeout(() => {
            this.loading.classList.add('hidden');
        }, 1000);
        
        // Set up event listeners
        this.setupNavigation();
        this.setupScrollEffects();
        this.setupMobileMenu();
        
        // Load initial route
        this.loadRoute(this.getRouteFromHash());
        
        // Listen for hash changes
        window.addEventListener('hashchange', () => {
            this.loadRoute(this.getRouteFromHash());
        });
    }
    
    getRouteFromHash() {
        const hash = window.location.hash.slice(1);
        return hash || 'home';
    }
    
    setupNavigation() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = link.getAttribute('data-route');
                this.navigateTo(route);
            });
        });
        
        // Logo navigation
        document.querySelector('.logo-link').addEventListener('click', (e) => {
            e.preventDefault();
            this.navigateTo('home');
        });
    }
    
    setupScrollEffects() {
        const navbar = document.querySelector('.navbar');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });
    }
    
    setupMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
    
    navigateTo(route) {
        if (this.routes[route]) {
            window.location.hash = route;
            this.loadRoute(route);
        }
    }
    
    loadRoute(route) {
        if (!this.routes[route]) route = 'home';
        
        // Update active nav link
        this.updateActiveNavLink(route);
        
        // Fade out current content
        this.app.classList.add('fade-out');
        
        setTimeout(() => {
            // Update page title
            this.updatePageTitle(route);
            
            // Load new content
            this.app.innerHTML = this.routes[route]();
            
            // Fade in new content
            this.app.classList.remove('fade-out');
            this.app.classList.add('page-enter');
            
            setTimeout(() => {
                this.app.classList.remove('page-enter');
                this.app.classList.add('page-enter-active');
            }, 10);
            
            // Initialize page-specific functionality
            this.initializePageFeatures(route);
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
        }, 150);
        
        this.currentRoute = route;
    }
    
    updateActiveNavLink(route) {
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-route') === route) {
                link.classList.add('active');
            }
        });
    }
    
    updatePageTitle(route) {
        const titles = {
            'home': 'infra',
            'project': 'Notre Projet - infra',
            'documentation': 'Documentation - infra',
            'challenges': 'Difficultés rencontrées - infra',
            'contact': 'Contact - infra'
        };
        document.title = titles[route] || 'infra';
    }
    
    initializePageFeatures(route) {
        if (route === 'contact') {
            this.setupContactForm();
        }
        
        if (route === 'home') {
            this.setupCTAButton();
        }
        
        if (route === 'documentation') {
            this.setupDocumentationNavigation();
        }
        
        // Reinitialize animations
        this.initializeAnimations();
    }
    
    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = new FormData(this);
                const data = Object.fromEntries(formData);
                
                if (!data.name || !data.email || !data.message) {
                    alert('Veuillez remplir tous les champs obligatoires.');
                    return;
                }
                
                alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
                this.reset();
            });
        }
    }
    
    setupCTAButton() {
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateTo('project');
            });
        }
    }
    
    setupDocumentationNavigation() {
        const tocLinks = document.querySelectorAll('.toc-list a');
        tocLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    initializeAnimations() {
        // Intersection Observer for fade-in animations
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

        // Observe all cards
        const cards = document.querySelectorAll('.feature-card, .creator-card, .spec-item');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }
    
    // Route content renderers
    renderHome() {
        return `
            <section class="hero">
                <div class="container">
                    <div class="hero-content">
                        <h1 class="hero-title">Infrastructure Réseau Professionnelle</h1>
                        <p class="hero-subtitle">Une solution réseau moderne, sécurisée et performante</p>
                        <a href="#project" class="cta-button">Découvrir notre projet</a>
                    </div>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <h2 class="section-title">Notre Infrastructure</h2>
                    <p class="section-description">
                        Découvrez notre architecture réseau conçue pour offrir performance, 
                        sécurité et évolutivité à votre entreprise.
                    </p>
                    <div class="infra-image-container">
                        <img src="img/infra.png" alt="Infrastructure Réseau" class="infra-image">
                    </div>
                    <div class="features-grid">
                        <div class="feature-card">
                            <div class="feature-icon">🔒</div>
                            <h3>Sécurité Avancée</h3>
                            <p>Protection multicouche avec pare-feu et systèmes de détection d'intrusion</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">⚡</div>
                            <h3>Haute Performance</h3>
                            <p>Infrastructure optimisée pour des temps de réponse minimaux</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">📈</div>
                            <h3>Évolutivité</h3>
                            <p>Architecture flexible qui grandit avec vos besoins</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🔄</div>
                            <h3>Haute Disponibilité</h3>
                            <p>Redondance et basculement automatique pour une continuité de service</p>
                        </div>
                    </div>
                </div>
            </section>

            <section class="team">
                <div class="container">
                    <h2 class="section-title">Les Créateurs</h2>
                    <p class="section-description">
                        L'équipe d'experts derrière cette infrastructure réseau innovante
                    </p>
                    <div class="team-content">
                        <div class="team-image-container">
                            <img src="img/creators.jpg" alt="Créateurs du réseau" class="team-image">
                        </div>
                        <div class="team-info">
                            <div class="creator-card">
                                <h3>Nassim Berkhli</h3>
                                <p class="role">Architecte Réseau</p>
                                <p class="description">Expert en conception et déploiement d'infrastructures réseau complexes</p>
                            </div>
                            <div class="creator-card">
                                <h3>El Mokhtar Boussalef</h3>
                                <p class="role">Ingénieur Réseau</p>
                                <p class="description">Spécialiste en sécurité réseau et optimisation des performances</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
    
    renderProject() {
        return `
            <section class="page-header">
                <div class="container">
                    <h1 class="page-title">Notre Projet</h1>
                    <p class="page-subtitle">Construire une infrastructure réseau sécurisée — de zéro à la maîtrise</p>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <article class="blog-article">
                        <div class="article-content">
                            <p class="intro-text">
                                Depuis quelque temps, on s'est lancé un défi : concevoir et déployer une infrastructure réseau complète, à partir de rien.
                                L'objectif est de comprendre concrètement les bonnes pratiques de segmentation, de routage et de sécurisation d'un réseau d'entreprise.
                            </p>
                            
                            <p>
                                En cours de route, Nassim m'a rejoint dans le projet. Ensemble, nous faisons évoluer l'infrastructure en partageant nos compétences et nos découvertes au fil de la mise en place.
                                À terme, notre but est d'aller plus loin : apprendre à attaquer et défendre ce même réseau, afin de renforcer nos connaissances en cybersécurité.
                            </p>

                            <h2>Objectif du projet</h2>
                            <p>
                                L'idée de départ est simple : partir d'une base matérielle accessible (PCs, un switch Cisco, un firewall Palo Alto et un Raspberry Pi) et bâtir un environnement réseau réaliste.
                                Cette maquette nous permet de manipuler les équipements comme dans un contexte professionnel, tout en gardant la liberté d'expérimenter et d'apprendre.
                            </p>

                            <h2>Structure du réseau</h2>
                            <p>L'infrastructure repose sur une segmentation en VLANs, une pratique essentielle pour cloisonner les flux et limiter la propagation d'éventuelles attaques.</p>

                            <div class="infra-image-container">
                                <img src="img/infra.png" alt="Infrastructure Réseau" class="infra-image">
                            </div>

                            <div class="vlans-grid">
                                <div class="vlan-card">
                                    <h3>🔧 VLAN 99 – Administration</h3>
                                    <p>Réseau réservé à la gestion des équipements critiques (switch, firewall, etc.).
                                    Aucun poste utilisateur ne doit y avoir accès : il est strictement isolé pour éviter toute compromission des outils d'administration.</p>
                                </div>

                                <div class="vlan-card">
                                    <h3>👥 VLAN 10 – Collaborateurs</h3>
                                    <p>Espace de travail principal, destiné aux postes utilisateurs (PCs étudiants ou collaborateurs).
                                    Ce VLAN ne communique pas directement avec les serveurs, sauf via les services explicitement autorisés, comme HTTP ou HTTPS.</p>
                                </div>

                                <div class="vlan-card">
                                    <h3>🖥️ VLAN 20 – Serveurs</h3>
                                    <p>Réseau regroupant les serveurs internes (applications, bases de données, services partagés, etc.).
                                    Il est séparé des postes clients afin de renforcer la sécurité et le contrôle des flux.</p>
                                </div>

                                <div class="vlan-card">
                                    <h3>🌐 DMZ</h3>
                                    <p>Une zone démilitarisée (DMZ) a été ajoutée afin d'héberger les services accessibles depuis l'extérieur.
                                    Cette zone intermédiaire permet de limiter l'exposition du réseau interne tout en offrant des services publics.</p>
                                </div>
                            </div>

                            <h3>Contenu de la DMZ</h3>
                            <p>Elle contient actuellement :</p>
                            <ul>
                                <li><strong>Un serveur HTTP</strong>, destiné à héberger un site web interne et des pages de test.</li>
                                <li><strong>Le serveur VPN (WireGuard)</strong>, hébergé sur le Raspberry Pi, permettant un accès distant sécurisé.</li>
                            </ul>

                            <p>
                                La DMZ est strictement contrôlée par le firewall Palo Alto, qui autorise uniquement les flux nécessaires :
                            </p>
                            <ul>
                                <li>Depuis Internet vers la DMZ.</li>
                                <li>Depuis la DMZ vers le réseau interne, de manière très limitée et uniquement pour les besoins du VPN.</li>
                            </ul>

                            <h2>Switch Cisco Catalyst 2960</h2>
                            <p>
                                Le switch Cisco Catalyst 2960 est au cœur de la segmentation réseau.
                                Il assure plusieurs fonctions essentielles :
                            </p>
                            <ul>
                                <li>Création et gestion des VLANs.</li>
                                <li>Attribution des ports aux différents VLANs.</li>
                                <li>Établissement d'un lien trunk vers le firewall Palo Alto pour transporter tous les VLANs.</li>
                            </ul>
                            <p>
                                Le switch ne réalise pas le routage inter-VLAN : cette responsabilité est confiée au firewall, afin que toutes les communications entre VLANs passent par un point de contrôle unique.
                            </p>

                            <h2>Firewall Palo Alto</h2>
                            <p>
                                Le firewall Palo Alto joue un rôle central dans l'architecture.
                                Il assure le routage inter-VLAN, la mise en œuvre des politiques de sécurité et le contrôle de l'accès à Internet (NAT, filtrage sortant, etc.).
                            </p>

                            <p>Chaque VLAN est relié au firewall via une sous-interface dédiée, par exemple :</p>
                            <ul>
                                <li>VLAN 99 → 192.168.99.1</li>
                                <li>VLAN 10 → 192.168.10.1</li>
                                <li>VLAN 20 → 192.168.20.1</li>
                            </ul>

                            <p>Cette configuration nous permet de définir des politiques de sécurité précises :</p>
                            <ul>
                                <li>Accès Internet autorisé pour la DMZ, mais restreint pour les autres VLANs.</li>
                                <li>Autorisation des flux HTTP/HTTPS entre les collaborateurs et les serveurs internes.</li>
                                <li>Accès complet pour l'administration.</li>
                                <li>Blocage ou supervision renforcée des communications entre DMZ et réseau interne.</li>
                            </ul>

                            <h2>Raspberry Pi – VPN WireGuard</h2>
                            <p>
                                Le Raspberry Pi joue un rôle clé dans la DMZ : il héberge un serveur VPN WireGuard qui permet une connexion distante sécurisée au réseau interne.
                                Le firewall redirige le trafic VPN entrant vers ce Raspberry Pi, tout en limitant les flux sortants depuis la DMZ pour éviter tout risque d'intrusion latérale.
                            </p>
                            <p>
                                Cette configuration nous permet de nous connecter à distance et d'accéder aux ressources internes comme si nous étions sur place, tout en conservant un haut niveau de sécurité.
                            </p>

                            <h2>En résumé</h2>
                            <p>Ce projet nous permet d'apprendre à :</p>
                            <ul>
                                <li>Concevoir une architecture réseau segmentée et sécurisée.</li>
                                <li>Mettre en œuvre une DMZ pour héberger des services exposés au public.</li>
                                <li>Configurer un switch Cisco et un firewall Palo Alto.</li>
                                <li>Gérer un accès distant sécurisé via VPN WireGuard.</li>
                                <li>Préparer des scénarios d'attaque et de défense réalistes pour développer nos compétences en cybersécurité.</li>
                            </ul>
                            <p>C'est un excellent terrain d'expérimentation pour progresser à la fois en administration réseau et en sécurité défensive.</p>

                            <div class="next-steps">
                                <h2>Prochaine étape</h2>
                                <p>
                                    Une fois l'infrastructure stabilisée, nous prévoyons de la soumettre à des tests d'intrusion contrôlés, d'analyser les journaux et d'identifier les points d'amélioration afin de renforcer la sécurité globale du réseau.
                                </p>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
        `;
    }
    
    renderDocumentation() {
        return `
            <section class="page-header">
                <div class="container">
                    <h1 class="page-title">Documentation</h1>
                    <p class="page-subtitle">Documentation complète de l'infrastructure réseau</p>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <article class="blog-article">
                        <div class="article-content">
                            <!-- Sommaire -->
                            <div class="table-of-contents">
                                <h2>Sommaire</h2>
                                <ol class="toc-list">
                                    <li><a href="#vue-ensemble">Vue d'ensemble</a></li>
                                    <li><a href="#architecture-logique">Architecture logique</a></li>
                                    <li><a href="#configuration-switch">Configuration du switch</a></li>
                                    <li><a href="#adressage-externe">Adressage externe</a></li>
                                    <li><a href="#regles-securite">Règles de sécurité — Firewall Palo Alto</a></li>
                                    <li><a href="#traduction-adresses">Traduction d'adresses (NAT)</a></li>
                                    <li><a href="#integration-vpn">Intégration du VPN WireGuard</a></li>
                                    <li><a href="#securite-supervision">Sécurité et supervision</a></li>
                                    <li><a href="#conclusion">Conclusion</a></li>
                                </ol>
                            </div>

                            <h2 id="vue-ensemble">1. Vue d'ensemble</h2>
                            <p>
                                Cette infrastructure réseau a été conçue dans un objectif pédagogique : comprendre et appliquer les bonnes pratiques de segmentation, de routage et de sécurisation d'un environnement d'entreprise.
                                Elle repose sur des équipements physiques variés, permettant de simuler un réseau complet, depuis la couche d'accès jusqu'à la sécurité périmétrique.
                            </p>

                            <h3>Équipements utilisés</h3>
                            <ul>
                                <li>1 firewall <strong>Palo Alto</strong> (point central de routage, de filtrage et de NAT)</li>
                                <li>1 switch <strong>Cisco Catalyst 2960</strong> (L2)</li>
                                <li>1 <strong>Raspberry Pi</strong> dédié au VPN WireGuard</li>
                                <li>1 <strong>serveur HTTP</strong> hébergé dans la DMZ</li>
                                <li>Plusieurs <strong>postes clients</strong> répartis dans les VLANs internes</li>
                            </ul>

                            <h3>Composants logiques</h3>
                            <ul>
                                <li>3 VLANs internes : Users, Serveurs, Administration</li>
                                <li>1 zone DMZ hébergeant les services exposés (HTTP et VPN)</li>
                                <li>1 adresse publique temporaire pour la connectivité externe</li>
                            </ul>
                            <p>L'ensemble du routage inter-VLAN et de la sécurité est géré par le firewall Palo Alto, garantissant un contrôle centralisé des flux.</p>

                            <h2 id="architecture-logique">2. Architecture logique</h2>
                            
                            <h3>Zones principales</h3>
                            <div class="table-container">
                                <table class="doc-table">
                                    <thead>
                                        <tr>
                                            <th>Zone</th>
                                            <th>Description</th>
                                            <th>Sous-réseau</th>
                                            <th>Exemple d'hôtes</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>WAN</strong></td>
                                            <td>Connexion Internet via adresse publique</td>
                                            <td>24.222.10.0/30</td>
                                            <td>Routeur Internet : 24.222.10.1<br>Firewall WAN : 24.222.10.2</td>
                                        </tr>
                                        <tr>
                                            <td><strong>DMZ</strong></td>
                                            <td>Zone exposée aux connexions externes</td>
                                            <td>192.168.30.0/30</td>
                                            <td>Serveur HTTP : 192.168.30.2<br>Raspberry Pi (VPN) : 192.168.30.3</td>
                                        </tr>
                                        <tr>
                                            <td><strong>VLAN 10 – Users</strong></td>
                                            <td>Postes clients et machines collaboratives</td>
                                            <td>192.168.10.0/24</td>
                                            <td>PC1 : 192.168.10.10<br>PC2 : 192.168.10.11</td>
                                        </tr>
                                        <tr>
                                            <td><strong>VLAN 20 – Serveurs</strong></td>
                                            <td>Serveurs internes non exposés</td>
                                            <td>192.168.20.0/30</td>
                                            <td>NAS : 192.168.20.2</td>
                                        </tr>
                                        <tr>
                                            <td><strong>VLAN 99 – Admin</strong></td>
                                            <td>Gestion des équipements et supervision</td>
                                            <td>192.168.99.0/30</td>
                                            <td>Poste Admin : 192.168.99.2<br>Firewall : 192.168.99.1</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3>VLANs internes</h3>
                            
                            <div class="vlans-grid">
                                <div class="vlan-card">
                                    <h4>VLAN 10 – Users</h4>
                                    <ul>
                                        <li><strong>Sous-réseau :</strong> 192.168.10.0/24</li>
                                        <li><strong>Passerelle :</strong> 192.168.10.1</li>
                                        <li><strong>Rôle :</strong> postes utilisateurs et machines collaboratives</li>
                                        <li><strong>Attribution :</strong> DHCP</li>
                                        <li><strong>Plage dynamique :</strong> 192.168.10.2 – 192.168.10.99</li>
                                    </ul>
                                </div>

                                <div class="vlan-card">
                                    <h4>VLAN 20 – Serveurs</h4>
                                    <ul>
                                        <li><strong>Sous-réseau :</strong> 192.168.20.0/30</li>
                                        <li><strong>Passerelle :</strong> 192.168.20.1</li>
                                        <li><strong>Rôle :</strong> hébergement des serveurs internes (NAS, applications internes)</li>
                                        <li><strong>Attribution :</strong> statique</li>
                                    </ul>
                                </div>

                                <div class="vlan-card">
                                    <h4>VLAN 99 – Administration</h4>
                                    <ul>
                                        <li><strong>Sous-réseau :</strong> 192.168.99.0/30</li>
                                        <li><strong>Passerelle :</strong> 192.168.99.1</li>
                                        <li><strong>Rôle :</strong> postes administrateurs et supervision</li>
                                        <li><strong>Attribution :</strong> statique</li>
                                        <li><strong>Accès :</strong> complet vers l'ensemble des zones</li>
                                    </ul>
                                </div>
                            </div>

                            <h2 id="configuration-switch">3. Configuration du switch</h2>
                            <p>
                                Le switch Cisco Catalyst 2960 assure la segmentation logique du réseau.
                                Chaque VLAN est associé à un sous-réseau distinct et transporté via un lien trunk vers le firewall Palo Alto.
                            </p>
                            <ul>
                                <li>Les ports dédiés aux postes utilisateurs sont en mode access, assignés au VLAN correspondant.</li>
                                <li>Le port trunk connecté au firewall transporte les VLANs 10, 20, 30 et 99.</li>
                                <li>Aucun routage n'est effectué sur le switch, conformément au principe de routage centralisé via le firewall.</li>
                            </ul>

                            <h2 id="adressage-externe">4. Adressage externe</h2>
                            <ul>
                                <li><strong>Adresse publique du réseau (temporaire) :</strong> 24.222.10.1</li>
                                <li><strong>Adresse WAN du firewall :</strong> 24.222.10.2</li>
                                <li><strong>Service exposé depuis Internet :</strong> 24.222.10.10 (redirigé vers la DMZ)</li>
                            </ul>

                            <h2 id="regles-securite">5. Règles de sécurité — Firewall Palo Alto</h2>
                            <p>Le firewall constitue le cœur du réseau : il assure le routage inter-VLAN, le contrôle d'accès et la traduction d'adresses (NAT).</p>

                            <h3>Principes généraux</h3>
                            <ul>
                                <li>Chaque VLAN correspond à une zone logique du firewall.</li>
                                <li>Les communications inter-zones sont autorisées uniquement selon les besoins métier.</li>
                                <li>Le VLAN Admin dispose d'un accès complet à l'ensemble des zones.</li>
                                <li>Les communications entre zones non définies explicitement sont bloquées par défaut.</li>
                            </ul>

                            <h3>Politique de sécurité (règles principales)</h3>
                            <div class="table-container">
                                <table class="doc-table">
                                    <thead>
                                        <tr>
                                            <th>Nom</th>
                                            <th>Zone source</th>
                                            <th>Zone destination</th>
                                            <th>Service autorisé</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Admin-to-all</td>
                                            <td>Admin</td>
                                            <td>Any</td>
                                            <td>Any</td>
                                            <td class="allow">Allow</td>
                                        </tr>
                                        <tr>
                                            <td>All-to-admin</td>
                                            <td>Any</td>
                                            <td>Admin</td>
                                            <td>Any</td>
                                            <td class="deny">Deny</td>
                                        </tr>
                                        <tr>
                                            <td>Users-to-servers</td>
                                            <td>Users</td>
                                            <td>Servers</td>
                                            <td>Ping, FTP</td>
                                            <td class="allow">Allow</td>
                                        </tr>
                                        <tr>
                                            <td>Servers-to-users</td>
                                            <td>Servers</td>
                                            <td>Users</td>
                                            <td>Ping, FTP</td>
                                            <td class="allow">Allow</td>
                                        </tr>
                                        <tr>
                                            <td>DMZ-to-WAN</td>
                                            <td>DMZ</td>
                                            <td>WAN</td>
                                            <td>Any</td>
                                            <td class="allow">Allow</td>
                                        </tr>
                                        <tr>
                                            <td>WAN-to-DMZ</td>
                                            <td>WAN</td>
                                            <td>DMZ</td>
                                            <td>HTTP, HTTPS</td>
                                            <td class="allow">Allow</td>
                                        </tr>
                                        <tr>
                                            <td>Intrazone</td>
                                            <td>Same Zone</td>
                                            <td>Same Zone</td>
                                            <td>Any</td>
                                            <td class="allow">Allow</td>
                                        </tr>
                                        <tr>
                                            <td>Interzone-default</td>
                                            <td>Any</td>
                                            <td>Any</td>
                                            <td>Any</td>
                                            <td class="deny">Deny</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h2 id="traduction-adresses">6. Traduction d'adresses (NAT)</h2>
                            
                            <h3>Objectifs</h3>
                            <ul>
                                <li>Rendre accessible le serveur HTTP hébergé dans la DMZ depuis Internet.</li>
                                <li>Permettre aux administrateurs d'accéder à Internet pour les mises à jour et la supervision.</li>
                            </ul>

                            <h3>Configurations</h3>
                            <div class="config-section">
                                <h4>NAT statique (WAN → DMZ)</h4>
                                <ul>
                                    <li><strong>Source :</strong> WAN (toute origine)</li>
                                    <li><strong>Destination :</strong> 24.222.10.10</li>
                                    <li><strong>Traduction :</strong> 192.168.30.2 (serveur HTTP)</li>
                                    <li><strong>Ports :</strong> TCP/80 et TCP/443</li>
                                </ul>
                            </div>

                            <div class="config-section">
                                <h4>NAT dynamique (PAT) – Admin → WAN</h4>
                                <ul>
                                    <li><strong>Source :</strong> 192.168.99.0/30</li>
                                    <li><strong>Destination :</strong> Internet</li>
                                    <li><strong>Traduction :</strong> adresse publique du firewall + ports dynamiques</li>
                                </ul>
                            </div>

                            <h2 id="integration-vpn">7. Intégration du VPN WireGuard</h2>
                            <p>
                                Le Raspberry Pi héberge un serveur WireGuard, intégré dans la DMZ (192.168.30.3).
                                Il permet un accès distant sécurisé au réseau interne, en particulier au VLAN 10 (Users).
                                Une fois connecté, l'utilisateur distant est traité comme un poste interne, bénéficiant des mêmes règles de routage et de filtrage.
                            </p>

                            <h3>Configuration WireGuard (exemple simplifié)</h3>
                            <div class="config-section">
                                <h4>Serveur WireGuard (Raspberry Pi)</h4>
                                <ul>
                                    <li><strong>Interface :</strong> wg0</li>
                                    <li><strong>Adresse :</strong> 10.10.10.1/24</li>
                                    <li><strong>Port d'écoute :</strong> 51820/UDP</li>
                                    <li><strong>Peer autorisé :</strong> 10.10.10.2/32</li>
                                    <li><strong>Post-up :</strong> routage vers 192.168.10.0/24 via le firewall</li>
                                </ul>
                            </div>

                            <div class="config-section">
                                <h4>Client distant (PC personnel)</h4>
                                <ul>
                                    <li><strong>Adresse VPN :</strong> 10.10.10.2/32</li>
                                    <li><strong>Endpoint :</strong> 24.222.10.10:51820</li>
                                    <li><strong>AllowedIPs :</strong> 192.168.10.0/24</li>
                                </ul>
                            </div>

                            <p>Grâce à cette configuration :</p>
                            <ul>
                                <li>L'utilisateur distant peut se connecter au VLAN 10 pour accéder aux postes ou serveurs internes.</li>
                                <li>Le trafic est chiffré de bout en bout entre le client et le Raspberry Pi.</li>
                                <li>Le firewall autorise le flux UDP 51820 depuis le WAN vers la DMZ (vers le Raspberry Pi).</li>
                            </ul>

                            <h2 id="securite-supervision">8. Sécurité et supervision</h2>
                            <ul>
                                <li>Le VLAN 99 (Administration) conserve un accès total pour la maintenance et le monitoring.</li>
                                <li>Le firewall assure la journalisation des connexions inter-zones et des événements système.</li>
                                <li>Le trafic VPN est isolé dans une zone logique dédiée, avec des règles spécifiques vers le VLAN 10.</li>
                                <li>Des règles de filtrage minimales sont appliquées entre la DMZ et les VLANs internes, limitant les surfaces d'exposition.</li>
                            </ul>

                            <div class="next-steps">
                                <h2 id="conclusion">    Conclusion</h2>
                                <p>
                                    L'infrastructure actuelle est fonctionnelle et répond aux exigences fondamentales d'un réseau segmenté et sécurisé. <br>
                                    Elle repose sur une séparation claire entre les zones (WAN, DMZ, LAN, Administration) et un contrôle centralisé des flux par le firewall Palo Alto. </br>
                                    L'intégration de WireGuard sur le Raspberry Pi offre un accès distant sécurisé, conforme aux bonnes pratiques d'administration réseau.
                                </p>
                                <p>
                                    Cette maquette constitue désormais une base solide pour l'apprentissage de la sécurité défensive, de l'analyse de trafic et des scénarios d'attaque contrôlés.
                                </p>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
        `;
    }
    
    renderChallenges() {
        return `
            <section class="page-header">
                <div class="container">
                    <h1 class="page-title">Difficultés rencontrées</h1>
                    <p class="page-subtitle">Problèmes techniques et solutions lors de la mise en place de l'infrastructure</p>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <article class="blog-article">
                        <div class="article-content">
                            <p class="intro-text">
                                On a décidé de l'ajout d'une zone DMZ directement reliée au firewall, destinée à héberger un serveur HTTP avec un site internet de test.
                                L'objectif de cette zone est de permettre une accessibilité depuis l'extérieur (WAN), tout en maintenant le réseau interne (LAN) isolé pour des raisons de sécurité.
                            </p>

                            <h2>Réalisation</h2>
                            <p>
                                L'objectif était de créer des règles de sécurité distinctes pour chaque VLAN, et de contrôler précisément les flux entre VLANs (inter-VLAN).
                                Dans un premier temps, les résultats n'étaient pas ceux attendus :
                            </p>
                            
                            <div class="challenges-list">
                                <div class="challenge-item error">
                                    <h4>Communication entre VLANs impossible</h4>
                                    <p>La communication entre VLANs semblait impossible.</p>
                                </div>
                                <div class="challenge-item error">
                                    <h4>Accès Admin bloqué</h4>
                                    <p>Le VLAN Admin ne pouvait pas accéder à la DMZ.</p>
                                </div>
                                <div class="challenge-item error">
                                    <h4>Règles non appliquées</h4>
                                    <p>Certaines règles s'appliquaient mal, voire pas du tout.</p>
                                </div>
                                <div class="challenge-item success">
                                    <h4>WAN vers VLANs fonctionnel</h4>
                                    <p>En revanche, les connexions depuis le WAN vers les VLANs fonctionnaient, ce qui a initialement laissé penser à un problème de routage interne.</p>
                                </div>
                            </div>

                            <h2>Difficultés rencontrées</h2>

                            <div class="difficulty-section">
                                <h3>🔍 Diagnostic initial erroné du routage</h3>
                                <p>
                                    Au départ, le routeur virtuel par défaut du Palo Alto semblait incapable de gérer le trafic entre VLANs.
                                    En réalité, le routage fonctionnait parfaitement — c'est une erreur de manipulation dans la configuration des interfaces et zones qui empêchait la communication.
                                    Les sous-interfaces n'étaient pas toutes correctement associées à leurs zones respectives, ce qui bloquait les flux inter-VLAN.
                                </p>
                            </div>

                            <div class="difficulty-section">
                                <h3>🔗 Mauvaise association des sous-interfaces</h3>
                                <p>
                                    Certaines sous-interfaces (ex. VLAN Admin, VLAN DMZ) n'étaient pas reliées au bon profil de zone ou au bon routeur virtuel.
                                    Le trafic arrivait bien au firewall, mais sans correspondance de zone, il était rejeté par la politique de sécurité par défaut.
                                </p>
                            </div>

                            <div class="difficulty-section">
                                <h3>📋 Absence de visibilité dans les logs</h3>
                                <p>
                                    Le manque de logs au départ (ou leur lecture partielle) a rendu le diagnostic difficile.
                                    Une fois les journaux de trafic activés, il est apparu que le firewall bloquait bien les paquets inter-VLAN, mais pour des raisons de zones non associées et non de routage.
                                </p>
                            </div>

                            <div class="difficulty-section">
                                <h3>🏗️ Compréhension incomplète des objets VLAN sur Palo Alto</h3>
                                <p>
                                    Les VLANs ne sont pas directement "routables" : ils doivent être liés à des sous-interfaces L3, elles-mêmes associées à des zones.
                                    Sans cette hiérarchie (Interface → Zone → Routage), le trafic ne circule pas.
                                </p>
                            </div>

                            <h2>Découverte finale</h2>
                            <p>Après analyse et vérification complète des configurations, il s'est avéré que :</p>
                            
                            <div class="discovery-grid">
                                <div class="discovery-card success">
                                    <h4>Routeur virtuel fonctionnel</h4>
                                    <p>Le routeur virtuel par défaut fonctionnait parfaitement.</p>
                                </div>
                                <div class="discovery-card warning">
                                    <h4>Erreurs de configuration</h4>
                                    <p>Le problème provenait uniquement d'erreurs dans la configuration manuelle (zones, interfaces, politiques de sécurité).</p>
                                </div>
                                <div class="discovery-card success">
                                    <h4>Solution immédiate</h4>
                                    <p>Une fois les sous-interfaces correctement associées et les routes vérifiées, le routage inter-VLAN a immédiatement fonctionné.</p>
                                </div>
                            </div>

                            <p>Cette étape a permis de mieux comprendre la logique interne du Palo Alto :</p>
                            <div class="insight-box">
                                <p><strong>Les zones sont au cœur du modèle de sécurité.</strong> Le routage n'a d'effet que si les zones et interfaces sont correctement définies.</p>
                            </div>

                            <div class="next-steps">
                                <h2>Solutions et bonnes pratiques retenues</h2>
                                <ul>
                                    <li>Conserver le routeur virtuel par défaut pour gérer le trafic inter-VLAN.</li>
                                    <li>Créer une zone distincte pour chaque VLAN afin de bénéficier de politiques de sécurité indépendantes.</li>
                                    <li>Activer systématiquement les logs de session sur chaque règle de sécurité pour faciliter le diagnostic.</li>
                                    <li>Vérifier les associations interface → zone → routeur virtuel avant de suspecter un problème de routage.</li>
                                    <li>Documenter chaque modification pour éviter les incohérences futures.</li>
                                </ul>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
        `;
    }
    
    renderContact() {
        return `
            <section class="page-header">
                <div class="container">
                    <h1 class="page-title">Contactez-nous</h1>
                    <p class="page-subtitle">Nous sommes là pour répondre à vos questions !</p>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <div class="contact-grid">
                        <div class="contact-info">
                            <h2>Informations de Contact</h2>
                            <div class="contact-item">
                                <h3>📧 Email</h3>
                                <p>elmokhtar.boussalef@outlook.fr</p>
                                <p>nassim.berkhli@epita.fr</p>
                            </div>
                            <div class="contact-item">
                                <h3>📞 Téléphone</h3>
                                <p>+33 1 84 07 16 00</p>
                            </div>
                            <div class="contact-item">
                                <h3>📍 Adresse</h3>
                                <p>14-16 Rue Voltaire<br>94270 Le Kremlin-Bicêtre, France</p>
                            </div>
                            <div class="contact-item">
                                <h3>🕒 Horaires</h3>
                                <p>Lundi - Vendredi : 9h00 - 18h00<br>Support 24h/7j disponible</p>
                            </div>
                        </div>
                        
                        <div class="contact-form-container">
                            <h2>Envoyez-nous un message</h2>
                            <form class="contact-form" id="contactForm">
                                <div class="form-group">
                                    <label for="name">Nom complet</label>
                                    <input type="text" id="name" name="name" required>
                                </div>
                                <div class="form-group">
                                    <label for="email">Email</label>
                                    <input type="email" id="email" name="email" required>
                                </div>
                                <div class="form-group">
                                    <label for="company">Entreprise</label>
                                    <input type="text" id="company" name="company">
                                </div>
                                <div class="form-group">
                                    <label for="subject">Sujet</label>
                                    <select id="subject" name="subject" required>
                                        <option value="">Sélectionnez un sujet</option>
                                        <option value="infrastructure">Question sur l'infrastructure</option>
                                        <option value="quote">Demande de devis</option>
                                        <option value="support">Support technique</option>
                                        <option value="other">Autre</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="message">Message</label>
                                    <textarea id="message" name="message" rows="5" required></textarea>
                                </div>
                                <button type="submit" class="submit-btn">Envoyer le message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}

// Initialize the SPA when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SPARouter();
});
