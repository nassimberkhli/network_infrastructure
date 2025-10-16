// SPA Router and Content Manager
class SPARouter {
    constructor() {
        this.currentLanguage = 'fr';
        this.translations = {
            fr: {
                // Navigation
                nav_home: 'Accueil',
                nav_project: 'Notre Projet',
                nav_documentation: 'Documentation',
                nav_challenges: 'Difficultés',
                nav_contact: 'Contact',
                
                // Page titles
                title_home: 'infra',
                title_project: 'Notre Projet - infra',
                title_documentation: 'Documentation - infra',
                title_challenges: 'Difficultés rencontrées - infra',
                title_contact: 'Contact - infra',
                
                // Home page
                hero_title: 'Infrastructure Réseau Professionnelle',
                hero_subtitle: 'Une solution réseau moderne, sécurisée et performante',
                hero_cta: 'Découvrir notre projet',
                infra_title: 'Notre Infrastructure',
                infra_description: 'Découvrez notre architecture réseau conçue pour offrir performance, sécurité et évolutivité à votre entreprise.',
                security_title: 'Sécurité Avancée',
                security_desc: 'Protection multicouche avec pare-feu et systèmes de détection d\'intrusion',
                performance_title: 'Haute Performance',
                performance_desc: 'Infrastructure optimisée pour des temps de réponse minimaux',
                scalability_title: 'Évolutivité',
                scalability_desc: 'Architecture flexible qui grandit avec vos besoins',
                availability_title: 'Haute Disponibilité',
                availability_desc: 'Redondance et basculement automatique pour une continuité de service',
                team_title: 'Les Créateurs',
                team_description: 'L\'équipe d\'experts derrière cette infrastructure réseau innovante',
                nassim_role: 'Ingénieur en informatique - Junior',
                nassim_desc: 'Élève modèle qui excelle dans tous les domaines, toujours premier, même quand il ne veut pas.',
                mokhtar_role: 'Ingénieur en informatique - Junior',
                mokhtar_desc: 'Esprit brillant, encyclopédie vivante et modèle à suivre… selon lui.',
                
                // Project page
                project_title: 'Notre Projet',
                project_subtitle: 'Construire une infrastructure réseau sécurisée — de zéro à la maîtrise',
                
                // Documentation page
                doc_title: 'Documentation',
                doc_subtitle: 'Documentation complète de l\'infrastructure réseau',
                toc_title: 'Sommaire',
                
                // Challenges page
                challenges_title: 'Difficultés rencontrées',
                challenges_subtitle: 'Problèmes techniques et solutions lors de la mise en place de l\'infrastructure',
                
                // Contact page
                contact_title: 'Contactez-nous',
                contact_subtitle: 'Nous sommes là pour répondre à vos questions !',
                contact_info: 'Informations de Contact',
                contact_form_title: 'Envoyez-nous un message',
                form_name: 'Nom complet',
                form_email: 'Email',
                form_company: 'Entreprise',
                form_subject: 'Sujet',
                form_subject_select: 'Sélectionnez un sujet',
                form_subject_infra: 'Question sur l\'infrastructure',
                form_subject_quote: 'Demande de devis',
                form_subject_support: 'Support technique',
                form_subject_other: 'Autre',
                form_message: 'Message',
                form_submit: 'Envoyer le message',
                
                // Footer
                footer_rights: '© 2025 Infrastructure Réseau. Tous droits réservés.',
                footer_credits: 'Conçu par Nassim Berkhli & El Mokhtar Boussalef',
                
                // Project page content
                project_intro: 'Depuis quelque temps, on s\'est lancé un défi : concevoir et déployer une infrastructure réseau complète, à partir de rien. L\'objectif est de comprendre concrètement les bonnes pratiques de segmentation, de routage et de sécurisation d\'un réseau d\'entreprise.',
                project_team: 'En cours de route, Nassim m\'a rejoint dans le projet. Ensemble, nous faisons évoluer l\'infrastructure en partageant nos compétences et nos découvertes au fil de la mise en place. À terme, notre but est d\'aller plus loin : apprendre à attaquer et défendre ce même réseau, afin de renforcer nos connaissances en cybersécurité.',
                objective_title: 'Objectif du projet',
                objective_desc: 'L\'idée de départ est simple : partir d\'une base matérielle accessible (PCs, un switch Cisco, un firewall Palo Alto et un Raspberry Pi) et bâtir un environnement réseau réaliste. Cette maquette nous permet de manipuler les équipements comme dans un contexte professionnel, tout en gardant la liberté d\'expérimenter et d\'apprendre.',
                network_structure: 'Structure du réseau',
                network_desc: 'L\'infrastructure repose sur une segmentation en VLANs, une pratique essentielle pour cloisonner les flux et limiter la propagation d\'éventuelles attaques.',
                next_step_title: 'Prochaine étape',
                next_step_desc: 'Une fois l\'infrastructure stabilisée, nous prévoyons de la soumettre à des tests d\'intrusion contrôlés, d\'analyser les journaux et d\'identifier les points d\'amélioration afin de renforcer la sécurité globale du réseau.',
                
                // Documentation content
                overview_title: '1. Vue d\'ensemble',
                overview_desc: 'Cette infrastructure réseau a été conçue dans un objectif pédagogique : comprendre et appliquer les bonnes pratiques de segmentation, de routage et de sécurisation d\'un environnement d\'entreprise.',
                equipment_title: 'Équipements utilisés',
                logical_components: 'Composants logiques',
                conclusion_title: '9. Conclusion',
                conclusion_desc: 'L\'infrastructure actuelle est fonctionnelle et répond aux exigences fondamentales d\'un réseau segmenté et sécurisé.',
                
                // Challenges content
                challenges_intro: 'On a décidé de l\'ajout d\'une zone DMZ directement reliée au firewall, destinée à héberger un serveur HTTP avec un site internet de test. L\'objectif de cette zone est de permettre une accessibilité depuis l\'extérieur (WAN), tout en maintenant le réseau interne (LAN) isolé pour des raisons de sécurité.',
                realization_title: 'Réalisation',
                difficulties_title: 'Difficultés rencontrées',
                final_discovery: 'Découverte finale',
                solutions_title: 'Solutions et bonnes pratiques retenues',
                
                // VLAN descriptions
                vlan_admin_title: '🔧 VLAN 99 – Administration',
                vlan_admin_desc: 'Réseau réservé à la gestion des équipements critiques (switch, firewall, etc.). Aucun poste utilisateur ne doit y avoir accès : il est strictement isolé pour éviter toute compromission des outils d\'administration.',
                vlan_collab_title: '👥 VLAN 10 – Collaborateurs',
                vlan_collab_desc: 'Espace de travail principal, destiné aux postes utilisateurs (PCs étudiants ou collaborateurs). Ce VLAN ne communique pas directement avec les serveurs, sauf via les services explicitement autorisés, comme HTTP ou HTTPS.',
                vlan_servers_title: '🖥️ VLAN 20 – Serveurs',
                vlan_servers_desc: 'Réseau regroupant les serveurs internes (applications, bases de données, services partagés, etc.). Il est séparé des postes clients afin de renforcer la sécurité et le contrôle des flux.',
                vlan_dmz_title: '🌐 DMZ',
                vlan_dmz_desc: 'Une zone démilitarisée (DMZ) a été ajoutée afin d\'héberger les services accessibles depuis l\'extérieur. Cette zone intermédiaire permet de limiter l\'exposition du réseau interne tout en offrant des services publics.',
                
                // Challenges page detailed content
                realization_desc: 'L\'objectif était de créer des règles de sécurité distinctes pour chaque VLAN, et de contrôler précisément les flux entre VLANs (inter-VLAN). Dans un premier temps, les résultats n\'étaient pas ceux attendus :',
                diagnostic_error_title: '🔍 Diagnostic initial erroné du routage',
                diagnostic_error_desc: 'Au départ, le routeur virtuel par défaut du Palo Alto semblait incapable de gérer le trafic entre VLANs. En réalité, le routage fonctionnait parfaitement — c\'est une erreur de manipulation dans la configuration des interfaces et zones qui empêchait la communication.',
                final_discovery_desc: 'Après analyse et vérification complète des configurations, il s\'est avéré que :',
                router_working_title: '✅ Routeur virtuel fonctionnel',
                router_working_desc: 'Le routeur virtuel par défaut fonctionnait parfaitement.',
                config_errors_title: '⚠️ Erreurs de configuration',
                config_errors_desc: 'Le problème provenait uniquement d\'erreurs dans la configuration manuelle.',
                solution_1: 'Conserver le routeur virtuel par défaut pour gérer le trafic inter-VLAN.',
                solution_2: 'Créer une zone distincte pour chaque VLAN afin de bénéficier de politiques de sécurité indépendantes.',
                solution_3: 'Activer systématiquement les logs de session sur chaque règle de sécurité pour faciliter le diagnostic.',
                solution_4: 'Vérifier les associations interface → zone → routeur virtuel avant de suspecter un problème de routage.',
                solution_5: 'Documenter chaque modification pour éviter les incohérences futures.',
                
                // Documentation detailed content
                toc_overview: 'Vue d\'ensemble',
                toc_logical_arch: 'Architecture logique', 
                toc_switch_config: 'Configuration du switch',
                toc_external_addressing: 'Adressage externe',
                toc_security_rules: 'Règles de sécurité — Firewall Palo Alto',
                toc_nat: 'Traduction d\'adresses (NAT)',
                toc_vpn_integration: 'Intégration du VPN WireGuard',
                toc_security_monitoring: 'Sécurité et supervision',
                toc_conclusion: 'Conclusion',
                equipment_palo_alto: '1 firewall <strong>Palo Alto</strong> (point central de routage, de filtrage et de NAT)',
                equipment_cisco: '1 switch <strong>Cisco Catalyst 2960</strong> (L2)',
                equipment_raspberry: '1 <strong>Raspberry Pi</strong> dédié au VPN WireGuard',
                equipment_http_server: '1 <strong>serveur HTTP</strong> hébergé dans la DMZ',
                equipment_client_pcs: 'Plusieurs <strong>postes clients</strong> répartis dans les VLANs internes',
                logical_vlans: '3 VLANs internes : Users, Serveurs, Administration',
                logical_dmz: '1 zone DMZ hébergeant les services exposés (HTTP et VPN)',
                logical_public_ip: '1 adresse publique temporaire pour la connectivité externe',
                overview_desc_extended: 'Cette infrastructure réseau a été conçue dans un objectif pédagogique : comprendre et appliquer les bonnes pratiques de segmentation, de routage et de sécurisation d\'un environnement d\'entreprise. Elle repose sur des équipements physiques variés, permettant de simuler un réseau complet, depuis la couche d\'accès jusqu\'à la sécurité périmétrique.',
                routing_control_desc: 'L\'ensemble du routage inter-VLAN et de la sécurité est géré par le firewall Palo Alto, garantissant un contrôle centralisé des flux.',
                
                // Architecture section
                logical_arch_title: '2. Architecture logique',
                zones_table_title: 'Zones principales',
                zone_col: 'Zone',
                description_col: 'Description', 
                subnet_col: 'Sous-réseau',
                hosts_col: 'Exemple d\'hôtes',
                wan_zone: 'WAN',
                wan_desc: 'Connexion Internet via adresse publique',
                wan_subnet: '24.222.10.0/30',
                wan_hosts: 'Routeur Internet : 24.222.10.1<br>Firewall WAN : 24.222.10.2',
                dmz_zone: 'DMZ',
                dmz_desc: 'Zone exposée aux connexions externes',
                dmz_subnet: '192.168.30.0/30',
                dmz_hosts: 'Serveur HTTP : 192.168.30.2<br>Raspberry Pi (VPN) : 192.168.30.3',
                vlan10_zone: 'VLAN 10 – Users',
                vlan10_desc: 'Postes clients et machines collaboratives',
                vlan10_subnet: '192.168.10.0/24',
                vlan10_hosts: 'PC1 : 192.168.10.10<br>PC2 : 192.168.10.11',
                vlan20_zone: 'VLAN 20 – Serveurs',
                vlan20_desc: 'Serveurs internes non exposés',
                vlan20_subnet: '192.168.20.0/30',
                vlan20_hosts: 'NAS : 192.168.20.2',
                vlan99_zone: 'VLAN 99 – Admin',
                vlan99_desc: 'Gestion des équipements et supervision',
                vlan99_subnet: '192.168.99.0/30',
                vlan99_hosts: 'Poste Admin : 192.168.99.2<br>Firewall : 192.168.99.1',
                
                // VLANs internal details
                vlans_internal_title: 'VLANs internes',
                vlan10_details_title: 'VLAN 10 – Users',
                vlan10_subnet_detail: 'Sous-réseau : 192.168.10.0/24',
                vlan10_gateway: 'Passerelle : 192.168.10.1',
                vlan10_role: 'Rôle : postes utilisateurs et machines collaboratives',
                vlan10_attribution: 'Attribution : DHCP',
                vlan10_range: 'Plage dynamique : 192.168.10.2 – 192.168.10.99',
                vlan20_details_title: 'VLAN 20 – Serveurs',
                vlan20_subnet_detail: 'Sous-réseau : 192.168.20.0/30',
                vlan20_gateway: 'Passerelle : 192.168.20.1',
                vlan20_role: 'Rôle : hébergement des serveurs internes (NAS, applications internes)',
                vlan20_attribution: 'Attribution : statique',
                vlan99_details_title: 'VLAN 99 – Administration',
                vlan99_subnet_detail: 'Sous-réseau : 192.168.99.0/30',
                vlan99_gateway: 'Passerelle : 192.168.99.1',
                vlan99_role: 'Rôle : postes administrateurs et supervision',
                vlan99_attribution: 'Attribution : statique',
                vlan99_access: 'Accès : complet vers l\'ensemble des zones',
                
                // Switch configuration
                switch_config_title: '3. Configuration du switch',
                switch_desc_1: 'Le switch Cisco Catalyst 2960 assure la segmentation logique du réseau. Chaque VLAN est associé à un sous-réseau distinct et transporté via un lien trunk vers le firewall Palo Alto.',
                switch_desc_2: 'Les ports dédiés aux postes utilisateurs sont en mode access, assignés au VLAN correspondant.',
                switch_desc_3: 'Le port trunk connecté au firewall transporte les VLANs 10, 20, 30 et 99.',
                switch_desc_4: 'Aucun routage n\'est effectué sur le switch, conformément au principe de routage centralisé via le firewall.',
                
                // External addressing
                external_addr_title: '4. Adressage externe',
                public_addr: 'Adresse publique du réseau (temporaire) : 24.222.10.1',
                firewall_wan: 'Adresse WAN du firewall : 24.222.10.2',
                exposed_service: 'Service exposé depuis Internet : 24.222.10.10 (redirigé vers la DMZ)',
                
                // Security rules
                security_rules_title: '5. Règles de sécurité — Firewall Palo Alto',
                security_desc: 'Le firewall constitue le cœur du réseau : il assure le routage inter-VLAN, le contrôle d\'accès et la traduction d\'adresses (NAT).',
                general_principles_title: 'Principes généraux',
                principle_1: 'Chaque VLAN correspond à une zone logique du firewall.',
                principle_2: 'Les communications inter-zones sont autorisées uniquement selon les besoins métier.',
                principle_3: 'Le VLAN Admin dispose d\'un accès complet à l\'ensemble des zones.',
                principle_4: 'Les communications entre zones non définies explicitement sont bloquées par défaut.',
                security_policy_title: 'Politique de sécurité (règles principales)',
                rule_name_col: 'Nom',
                source_zone_col: 'Zone source',
                dest_zone_col: 'Zone destination',
                service_col: 'Service autorisé',
                action_col: 'Action',
                
                // NAT section
                nat_title: '6. Traduction d\'adresses (NAT)',
                nat_objectives_title: 'Objectifs',
                nat_obj_1: 'Rendre accessible le serveur HTTP hébergé dans la DMZ depuis Internet.',
                nat_obj_2: 'Permettre aux administrateurs d\'accéder à Internet pour les mises à jour et la supervision.',
                nat_configs_title: 'Configurations',
                nat_static_title: 'NAT statique (WAN → DMZ)',
                nat_static_source: 'Source : WAN (toute origine)',
                nat_static_dest: 'Destination : 24.222.10.10',
                nat_static_translation: 'Traduction : 192.168.30.2 (serveur HTTP)',
                nat_static_ports: 'Ports : TCP/80 et TCP/443',
                nat_dynamic_title: 'NAT dynamique (PAT) – Admin → WAN',
                nat_dynamic_source: 'Source : 192.168.99.0/30',
                nat_dynamic_dest: 'Destination : Internet',
                nat_dynamic_translation: 'Traduction : adresse publique du firewall + ports dynamiques',
                
                // VPN integration
                vpn_title: '7. Intégration du VPN WireGuard',
                vpn_desc: 'Le Raspberry Pi héberge un serveur WireGuard, intégré dans la DMZ (192.168.30.3). Il permet un accès distant sécurisé au réseau interne, en particulier au VLAN 10 (Users). Une fois connecté, l\'utilisateur distant est traité comme un poste interne, bénéficiant des mêmes règles de routage et de filtrage.',
                vpn_config_title: 'Configuration WireGuard (exemple simplifié)',
                vpn_server_title: 'Serveur WireGuard (Raspberry Pi)',
                vpn_server_interface: 'Interface : wg0',
                vpn_server_addr: 'Adresse : 10.10.10.1/24',
                vpn_server_port: 'Port d\'écoute : 51820/UDP',
                vpn_server_peer: 'Peer autorisé : 10.10.10.2/32',
                vpn_server_postup: 'Post-up : routage vers 192.168.10.0/24 via le firewall',
                vpn_client_title: 'Client distant (PC personnel)',
                vpn_client_addr: 'Adresse VPN : 10.10.10.2/32',
                vpn_client_endpoint: 'Endpoint : 24.222.10.10:51820',
                vpn_client_allowed: 'AllowedIPs : 192.168.10.0/24',
                vpn_benefits_desc: 'Grâce à cette configuration :',
                vpn_benefit_1: 'L\'utilisateur distant peut se connecter au VLAN 10 pour accéder aux postes ou serveurs internes.',
                vpn_benefit_2: 'Le trafic est chiffré de bout en bout entre le client et le Raspberry Pi.',
                vpn_benefit_3: 'Le firewall autorise le flux UDP 51820 depuis le WAN vers la DMZ (vers le Raspberry Pi).',
                
                // Security and monitoring
                security_monitoring_title: '8. Sécurité et supervision',
                monitoring_1: 'Le VLAN 99 (Administration) conserve un accès total pour la maintenance et le monitoring.',
                monitoring_2: 'Le firewall assure la journalisation des connexions inter-zones et des événements système.',
                monitoring_3: 'Le trafic VPN est isolé dans une zone logique dédiée, avec des règles spécifiques vers le VLAN 10.',
                monitoring_4: 'Des règles de filtrage minimales sont appliquées entre la DMZ et les VLANs internes, limitant les surfaces d\'exposition.',
                
                // Conclusion
                conclusion_desc_full: 'L\'infrastructure actuelle est fonctionnelle et répond aux exigences fondamentales d\'un réseau segmenté et sécurisé. Elle repose sur une séparation claire entre les zones (WAN, DMZ, LAN, Administration) et un contrôle centralisé des flux par le firewall Palo Alto. L\'intégration de WireGuard sur le Raspberry Pi offre un accès distant sécurisé, conforme aux bonnes pratiques d\'administration réseau. Cette maquette constitue désormais une base solide pour l\'apprentissage de la sécurité défensive, de l\'analyse de trafic et des scénarios d\'attaque contrôlés.'
            },
            en: {
                // Navigation
                nav_home: 'Home',
                nav_project: 'Our Project',
                nav_documentation: 'Documentation',
                nav_challenges: 'Challenges',
                nav_contact: 'Contact',
                
                // Page titles
                title_home: 'infra',
                title_project: 'Our Project - infra',
                title_documentation: 'Documentation - infra',
                title_challenges: 'Challenges Faced - infra',
                title_contact: 'Contact - infra',
                
                // Home page
                hero_title: 'Professional Network Infrastructure',
                hero_subtitle: 'A modern, secure and high-performance network solution',
                hero_cta: 'Discover our project',
                infra_title: 'Our Infrastructure',
                infra_description: 'Discover our network architecture designed to offer performance, security and scalability to your business.',
                security_title: 'Advanced Security',
                security_desc: 'Multi-layer protection with firewalls and intrusion detection systems',
                performance_title: 'High Performance',
                performance_desc: 'Infrastructure optimized for minimal response times',
                scalability_title: 'Scalability',
                scalability_desc: 'Flexible architecture that grows with your needs',
                availability_title: 'High Availability',
                availability_desc: 'Redundancy and automatic failover for service continuity',
                team_title: 'The Creators',
                team_description: 'The team of experts behind this innovative network infrastructure',
                nassim_role: 'Network Architect',
                nassim_desc: 'Expert in design and deployment of complex network infrastructures',
                mokhtar_role: 'Network Engineer',
                mokhtar_desc: 'Specialist in network security and performance optimization',
                
                // Project page
                project_title: 'Our Project',
                project_subtitle: 'Building a secure network infrastructure — from zero to mastery',
                
                // Documentation page
                doc_title: 'Documentation',
                doc_subtitle: 'Complete network infrastructure documentation',
                toc_title: 'Table of Contents',
                
                // Challenges page
                challenges_title: 'Challenges Faced',
                challenges_subtitle: 'Technical problems and solutions during infrastructure implementation',
                
                // Contact page
                contact_title: 'Contact Us',
                contact_subtitle: 'We are here to answer your questions!',
                contact_info: 'Contact Information',
                contact_form_title: 'Send us a message',
                form_name: 'Full name',
                form_email: 'Email',
                form_company: 'Company',
                form_subject: 'Subject',
                form_subject_select: 'Select a subject',
                form_subject_infra: 'Infrastructure question',
                form_subject_quote: 'Quote request',
                form_subject_support: 'Technical support',
                form_subject_other: 'Other',
                form_message: 'Message',
                form_submit: 'Send message',
                
                // Footer
                footer_rights: '© 2025 Network Infrastructure. All rights reserved.',
                footer_credits: 'Designed by Nassim Berkhli & El Mokhtar Boussalef',
                
                // Project page content
                project_intro: 'For some time now, we have set ourselves a challenge: to design and deploy a complete network infrastructure, from scratch. The objective is to concretely understand the best practices of segmentation, routing and securing an enterprise network.',
                project_team: 'Along the way, Nassim joined me in the project. Together, we evolve the infrastructure by sharing our skills and discoveries as we implement it. Ultimately, our goal is to go further: learn to attack and defend this same network, in order to strengthen our cybersecurity knowledge.',
                objective_title: 'Project Objective',
                objective_desc: 'The starting idea is simple: start from an accessible hardware base (PCs, a Cisco switch, a Palo Alto firewall and a Raspberry Pi) and build a realistic network environment. This model allows us to handle equipment as in a professional context, while keeping the freedom to experiment and learn.',
                network_structure: 'Network Structure',
                network_desc: 'The infrastructure is based on VLAN segmentation, an essential practice for compartmentalizing flows and limiting the spread of potential attacks.',
                next_step_title: 'Next Step',
                next_step_desc: 'Once the infrastructure is stabilized, we plan to subject it to controlled penetration testing, analyze logs and identify improvement points to strengthen the overall security of the network.',
                
                // Documentation content
                overview_title: '1. Overview',
                overview_desc: 'This network infrastructure has been designed with an educational objective: to understand and apply best practices for segmentation, routing and securing an enterprise environment.',
                equipment_title: 'Equipment Used',
                logical_components: 'Logical Components',
                conclusion_title: '9. Conclusion',
                conclusion_desc: 'The current infrastructure is functional and meets the fundamental requirements of a segmented and secure network.',
                
                // Challenges content
                challenges_intro: 'We decided to add a DMZ zone directly connected to the firewall, intended to host an HTTP server with a test website. The objective of this zone is to allow accessibility from the outside (WAN), while keeping the internal network (LAN) isolated for security reasons.',
                realization_title: 'Implementation',
                difficulties_title: 'Difficulties Encountered',
                final_discovery: 'Final Discovery',
                solutions_title: 'Solutions and Best Practices Retained',
                
                // VLAN descriptions
                vlan_admin_title: '🔧 VLAN 99 – Administration',
                vlan_admin_desc: 'Network reserved for managing critical equipment (switch, firewall, etc.). No user workstation should have access to it: it is strictly isolated to avoid any compromise of administration tools.',
                vlan_collab_title: '👥 VLAN 10 – Collaborators',
                vlan_collab_desc: 'Main workspace, intended for user workstations (student or collaborator PCs). This VLAN does not communicate directly with servers, except via explicitly authorized services, such as HTTP or HTTPS.',
                vlan_servers_title: '🖥️ VLAN 20 – Servers',
                vlan_servers_desc: 'Network grouping internal servers (applications, databases, shared services, etc.). It is separated from client workstations to strengthen security and flow control.',
                vlan_dmz_title: '🌐 DMZ',
                vlan_dmz_desc: 'A demilitarized zone (DMZ) has been added to host services accessible from outside. This intermediate zone allows limiting the exposure of the internal network while providing public services.',
                
                // Challenges page detailed content
                realization_desc: 'The objective was to create distinct security rules for each VLAN, and to precisely control flows between VLANs (inter-VLAN). Initially, the results were not as expected:',
                diagnostic_error_title: '🔍 Initial routing diagnostic error',
                diagnostic_error_desc: 'Initially, the Palo Alto\'s default virtual router seemed unable to handle traffic between VLANs. In reality, the routing was working perfectly — it was a configuration error in the interface and zone setup that was preventing communication.',
                final_discovery_desc: 'After analysis and complete verification of configurations, it turned out that:',
                router_working_title: '✅ Functional virtual router',
                router_working_desc: 'The default virtual router was working perfectly.',
                config_errors_title: '⚠️ Configuration errors',
                config_errors_desc: 'The problem came only from errors in manual configuration.',
                solution_1: 'Keep the default virtual router to manage inter-VLAN traffic.',
                solution_2: 'Create a distinct zone for each VLAN to benefit from independent security policies.',
                solution_3: 'Systematically enable session logs on each security rule to facilitate diagnosis.',
                solution_4: 'Verify interface → zone → virtual router associations before suspecting a routing problem.',
                solution_5: 'Document each modification to avoid future inconsistencies.',
                
                // Documentation detailed content
                toc_overview: 'Overview',
                toc_logical_arch: 'Logical architecture',
                toc_switch_config: 'Switch configuration',
                toc_external_addressing: 'External addressing',
                toc_security_rules: 'Security rules — Palo Alto Firewall',
                toc_nat: 'Network Address Translation (NAT)',
                toc_vpn_integration: 'WireGuard VPN Integration',
                toc_security_monitoring: 'Security and monitoring',
                toc_conclusion: 'Conclusion',
                equipment_palo_alto: '1 <strong>Palo Alto</strong> firewall (central point for routing, filtering and NAT)',
                equipment_cisco: '1 <strong>Cisco Catalyst 2960</strong> switch (L2)',
                equipment_raspberry: '1 <strong>Raspberry Pi</strong> dedicated to WireGuard VPN',
                equipment_http_server: '1 <strong>HTTP server</strong> hosted in the DMZ',
                equipment_client_pcs: 'Several <strong>client workstations</strong> distributed across internal VLANs',
                logical_vlans: '3 internal VLANs: Users, Servers, Administration',
                logical_dmz: '1 DMZ zone hosting exposed services (HTTP and VPN)',
                logical_public_ip: '1 temporary public address for external connectivity',
                overview_desc_extended: 'This network infrastructure has been designed with an educational objective: to understand and apply best practices for segmentation, routing and securing an enterprise environment. It is based on various physical equipment, making it possible to simulate a complete network, from the access layer to perimeter security.',
                routing_control_desc: 'All inter-VLAN routing and security is managed by the Palo Alto firewall, ensuring centralized flow control.',
                
                // Architecture section
                logical_arch_title: '2. Logical Architecture',
                zones_table_title: 'Main Zones',
                zone_col: 'Zone',
                description_col: 'Description',
                subnet_col: 'Subnet',
                hosts_col: 'Example Hosts',
                wan_zone: 'WAN',
                wan_desc: 'Internet connection via public address',
                wan_subnet: '24.222.10.0/30',
                wan_hosts: 'Internet Router: 24.222.10.1<br>Firewall WAN: 24.222.10.2',
                dmz_zone: 'DMZ',
                dmz_desc: 'Zone exposed to external connections',
                dmz_subnet: '192.168.30.0/30',
                dmz_hosts: 'HTTP Server: 192.168.30.2<br>Raspberry Pi (VPN): 192.168.30.3',
                vlan10_zone: 'VLAN 10 – Users',
                vlan10_desc: 'Client workstations and collaborative machines',
                vlan10_subnet: '192.168.10.0/24',
                vlan10_hosts: 'PC1: 192.168.10.10<br>PC2: 192.168.10.11',
                vlan20_zone: 'VLAN 20 – Servers',
                vlan20_desc: 'Internal servers not exposed',
                vlan20_subnet: '192.168.20.0/30',
                vlan20_hosts: 'NAS: 192.168.20.2',
                vlan99_zone: 'VLAN 99 – Admin',
                vlan99_desc: 'Equipment management and monitoring',
                vlan99_subnet: '192.168.99.0/30',
                vlan99_hosts: 'Admin Workstation: 192.168.99.2<br>Firewall: 192.168.99.1',
                
                // VLANs internal details
                vlans_internal_title: 'Internal VLANs',
                vlan10_details_title: 'VLAN 10 – Users',
                vlan10_subnet_detail: 'Subnet: 192.168.10.0/24',
                vlan10_gateway: 'Gateway: 192.168.10.1',
                vlan10_role: 'Role: user workstations and collaborative machines',
                vlan10_attribution: 'Assignment: DHCP',
                vlan10_range: 'Dynamic range: 192.168.10.2 – 192.168.10.99',
                vlan20_details_title: 'VLAN 20 – Servers',
                vlan20_subnet_detail: 'Subnet: 192.168.20.0/30',
                vlan20_gateway: 'Gateway: 192.168.20.1',
                vlan20_role: 'Role: hosting internal servers (NAS, internal applications)',
                vlan20_attribution: 'Assignment: static',
                vlan99_details_title: 'VLAN 99 – Administration',
                vlan99_subnet_detail: 'Subnet: 192.168.99.0/30',
                vlan99_gateway: 'Gateway: 192.168.99.1',
                vlan99_role: 'Role: administrator workstations and monitoring',
                vlan99_attribution: 'Assignment: static',
                vlan99_access: 'Access: complete to all zones',
                
                // Switch configuration
                switch_config_title: '3. Switch Configuration',
                switch_desc_1: 'The Cisco Catalyst 2960 switch provides logical network segmentation. Each VLAN is associated with a distinct subnet and transported via a trunk link to the Palo Alto firewall.',
                switch_desc_2: 'Ports dedicated to user workstations are in access mode, assigned to the corresponding VLAN.',
                switch_desc_3: 'The trunk port connected to the firewall carries VLANs 10, 20, 30 and 99.',
                switch_desc_4: 'No routing is performed on the switch, in accordance with the principle of centralized routing via the firewall.',
                
                // External addressing
                external_addr_title: '4. External Addressing',
                public_addr: 'Network public address (temporary): 24.222.10.1',
                firewall_wan: 'Firewall WAN address: 24.222.10.2',
                exposed_service: 'Service exposed from Internet: 24.222.10.10 (redirected to DMZ)',
                
                // Security rules
                security_rules_title: '5. Security Rules — Palo Alto Firewall',
                security_desc: 'The firewall is the heart of the network: it provides inter-VLAN routing, access control and address translation (NAT).',
                general_principles_title: 'General Principles',
                principle_1: 'Each VLAN corresponds to a logical zone of the firewall.',
                principle_2: 'Inter-zone communications are authorized only according to business needs.',
                principle_3: 'The Admin VLAN has complete access to all zones.',
                principle_4: 'Communications between zones not explicitly defined are blocked by default.',
                security_policy_title: 'Security Policy (main rules)',
                rule_name_col: 'Name',
                source_zone_col: 'Source Zone',
                dest_zone_col: 'Destination Zone',
                service_col: 'Authorized Service',
                action_col: 'Action',
                
                // NAT section
                nat_title: '6. Network Address Translation (NAT)',
                nat_objectives_title: 'Objectives',
                nat_obj_1: 'Make the HTTP server hosted in the DMZ accessible from the Internet.',
                nat_obj_2: 'Allow administrators to access the Internet for updates and monitoring.',
                nat_configs_title: 'Configurations',
                nat_static_title: 'Static NAT (WAN → DMZ)',
                nat_static_source: 'Source: WAN (any origin)',
                nat_static_dest: 'Destination: 24.222.10.10',
                nat_static_translation: 'Translation: 192.168.30.2 (HTTP server)',
                nat_static_ports: 'Ports: TCP/80 and TCP/443',
                nat_dynamic_title: 'Dynamic NAT (PAT) – Admin → WAN',
                nat_dynamic_source: 'Source: 192.168.99.0/30',
                nat_dynamic_dest: 'Destination: Internet',
                nat_dynamic_translation: 'Translation: firewall public address + dynamic ports',
                
                // VPN integration
                vpn_title: '7. WireGuard VPN Integration',
                vpn_desc: 'The Raspberry Pi hosts a WireGuard server, integrated in the DMZ (192.168.30.3). It allows secure remote access to the internal network, particularly VLAN 10 (Users). Once connected, the remote user is treated as an internal workstation, benefiting from the same routing and filtering rules.',
                vpn_config_title: 'WireGuard Configuration (simplified example)',
                vpn_server_title: 'WireGuard Server (Raspberry Pi)',
                vpn_server_interface: 'Interface: wg0',
                vpn_server_addr: 'Address: 10.10.10.1/24',
                vpn_server_port: 'Listen port: 51820/UDP',
                vpn_server_peer: 'Authorized peer: 10.10.10.2/32',
                vpn_server_postup: 'Post-up: routing to 192.168.10.0/24 via firewall',
                vpn_client_title: 'Remote Client (Personal PC)',
                vpn_client_addr: 'VPN address: 10.10.10.2/32',
                vpn_client_endpoint: 'Endpoint: 24.222.10.10:51820',
                vpn_client_allowed: 'AllowedIPs: 192.168.10.0/24',
                vpn_benefits_desc: 'Thanks to this configuration:',
                vpn_benefit_1: 'The remote user can connect to VLAN 10 to access internal workstations or servers.',
                vpn_benefit_2: 'Traffic is encrypted end-to-end between the client and the Raspberry Pi.',
                vpn_benefit_3: 'The firewall authorizes UDP 51820 flow from WAN to DMZ (to Raspberry Pi).',
                
                // Security and monitoring
                security_monitoring_title: '8. Security and Monitoring',
                monitoring_1: 'VLAN 99 (Administration) maintains full access for maintenance and monitoring.',
                monitoring_2: 'The firewall provides logging of inter-zone connections and system events.',
                monitoring_3: 'VPN traffic is isolated in a dedicated logical zone, with specific rules to VLAN 10.',
                monitoring_4: 'Minimal filtering rules are applied between the DMZ and internal VLANs, limiting exposure surfaces.',
                
                // Conclusion
                conclusion_desc_full: 'The current infrastructure is functional and meets the fundamental requirements of a segmented and secure network. It is based on a clear separation between zones (WAN, DMZ, LAN, Administration) and centralized flow control by the Palo Alto firewall. The integration of WireGuard on the Raspberry Pi provides secure remote access, compliant with network administration best practices. This model now constitutes a solid foundation for learning defensive security, traffic analysis and controlled attack scenarios.',
                
                // Documentation detailed content
                toc_overview: 'Overview',
                toc_logical_arch: 'Logical architecture',
                toc_switch_config: 'Switch configuration',
                toc_external_addressing: 'External addressing',
                toc_security_rules: 'Security rules — Palo Alto Firewall',
                toc_nat: 'Network Address Translation (NAT)',
                toc_vpn_integration: 'WireGuard VPN Integration',
                toc_security_monitoring: 'Security and monitoring',
                toc_conclusion: 'Conclusion',
                equipment_palo_alto: '1 <strong>Palo Alto</strong> firewall (central point for routing, filtering and NAT)',
                equipment_cisco: '1 <strong>Cisco Catalyst 2960</strong> switch (L2)',
                equipment_raspberry: '1 <strong>Raspberry Pi</strong> dedicated to WireGuard VPN',
                equipment_http_server: '1 <strong>HTTP server</strong> hosted in the DMZ',
                equipment_client_pcs: 'Several <strong>client workstations</strong> distributed across internal VLANs',
                logical_vlans: '3 internal VLANs: Users, Servers, Administration',
                logical_dmz: '1 DMZ zone hosting exposed services (HTTP and VPN)',
                logical_public_ip: '1 temporary public address for external connectivity',
                overview_desc_extended: 'This network infrastructure has been designed with an educational objective: to understand and apply best practices for segmentation, routing and securing an enterprise environment. It is based on various physical equipment, making it possible to simulate a complete network, from the access layer to perimeter security.',
                routing_control_desc: 'All inter-VLAN routing and security is managed by the Palo Alto firewall, ensuring centralized flow control.',
                
                // Architecture section
                logical_arch_title: '2. Logical Architecture',
                zones_table_title: 'Main Zones',
                zone_col: 'Zone',
                description_col: 'Description',
                subnet_col: 'Subnet',
                hosts_col: 'Example Hosts',
                wan_zone: 'WAN',
                wan_desc: 'Internet connection via public address',
                wan_subnet: '24.222.10.0/30',
                wan_hosts: 'Internet Router: 24.222.10.1<br>Firewall WAN: 24.222.10.2',
                dmz_zone: 'DMZ',
                dmz_desc: 'Zone exposed to external connections',
                dmz_subnet: '192.168.30.0/30',
                dmz_hosts: 'HTTP Server: 192.168.30.2<br>Raspberry Pi (VPN): 192.168.30.3',
                vlan10_zone: 'VLAN 10 – Users',
                vlan10_desc: 'Client workstations and collaborative machines',
                vlan10_subnet: '192.168.10.0/24',
                vlan10_hosts: 'PC1: 192.168.10.10<br>PC2: 192.168.10.11',
                vlan20_zone: 'VLAN 20 – Servers',
                vlan20_desc: 'Internal servers not exposed',
                vlan20_subnet: '192.168.20.0/30',
                vlan20_hosts: 'NAS: 192.168.20.2',
                vlan99_zone: 'VLAN 99 – Admin',
                vlan99_desc: 'Equipment management and monitoring',
                vlan99_subnet: '192.168.99.0/30',
                vlan99_hosts: 'Admin Workstation: 192.168.99.2<br>Firewall: 192.168.99.1',
                
                // VLANs internal details
                vlans_internal_title: 'Internal VLANs',
                vlan10_details_title: 'VLAN 10 – Users',
                vlan10_subnet_detail: 'Subnet: 192.168.10.0/24',
                vlan10_gateway: 'Gateway: 192.168.10.1',
                vlan10_role: 'Role: user workstations and collaborative machines',
                vlan10_attribution: 'Assignment: DHCP',
                vlan10_range: 'Dynamic range: 192.168.10.2 – 192.168.10.99',
                vlan20_details_title: 'VLAN 20 – Servers',
                vlan20_subnet_detail: 'Subnet: 192.168.20.0/30',
                vlan20_gateway: 'Gateway: 192.168.20.1',
                vlan20_role: 'Role: hosting internal servers (NAS, internal applications)',
                vlan20_attribution: 'Assignment: static',
                vlan99_details_title: 'VLAN 99 – Administration',
                vlan99_subnet_detail: 'Subnet: 192.168.99.0/30',
                vlan99_gateway: 'Gateway: 192.168.99.1',
                vlan99_role: 'Role: administrator workstations and monitoring',
                vlan99_attribution: 'Assignment: static',
                vlan99_access: 'Access: complete to all zones',
                
                // Switch configuration
                switch_config_title: '3. Switch Configuration',
                switch_desc_1: 'The Cisco Catalyst 2960 switch provides logical network segmentation. Each VLAN is associated with a distinct subnet and transported via a trunk link to the Palo Alto firewall.',
                switch_desc_2: 'Ports dedicated to user workstations are in access mode, assigned to the corresponding VLAN.',
                switch_desc_3: 'The trunk port connected to the firewall carries VLANs 10, 20, 30 and 99.',
                switch_desc_4: 'No routing is performed on the switch, in accordance with the principle of centralized routing via the firewall.',
                
                // External addressing
                external_addr_title: '4. External Addressing',
                public_addr: 'Network public address (temporary): 24.222.10.1',
                firewall_wan: 'Firewall WAN address: 24.222.10.2',
                exposed_service: 'Service exposed from Internet: 24.222.10.10 (redirected to DMZ)',
                
                // Security rules
                security_rules_title: '5. Security Rules — Palo Alto Firewall',
                security_desc: 'The firewall is the heart of the network: it provides inter-VLAN routing, access control and address translation (NAT).',
                general_principles_title: 'General Principles',
                principle_1: 'Each VLAN corresponds to a logical zone of the firewall.',
                principle_2: 'Inter-zone communications are authorized only according to business needs.',
                principle_3: 'The Admin VLAN has complete access to all zones.',
                principle_4: 'Communications between zones not explicitly defined are blocked by default.',
                security_policy_title: 'Security Policy (main rules)',
                rule_name_col: 'Name',
                source_zone_col: 'Source Zone',
                dest_zone_col: 'Destination Zone',
                service_col: 'Authorized Service',
                action_col: 'Action',
                
                // NAT section
                nat_title: '6. Network Address Translation (NAT)',
                nat_objectives_title: 'Objectives',
                nat_obj_1: 'Make the HTTP server hosted in the DMZ accessible from the Internet.',
                nat_obj_2: 'Allow administrators to access the Internet for updates and monitoring.',
                nat_configs_title: 'Configurations',
                nat_static_title: 'Static NAT (WAN → DMZ)',
                nat_static_source: 'Source: WAN (any origin)',
                nat_static_dest: 'Destination: 24.222.10.10',
                nat_static_translation: 'Translation: 192.168.30.2 (HTTP server)',
                nat_static_ports: 'Ports: TCP/80 and TCP/443',
                nat_dynamic_title: 'Dynamic NAT (PAT) – Admin → WAN',
                nat_dynamic_source: 'Source: 192.168.99.0/30',
                nat_dynamic_dest: 'Destination: Internet',
                nat_dynamic_translation: 'Translation: firewall public address + dynamic ports',
                
                // VPN integration
                vpn_title: '7. WireGuard VPN Integration',
                vpn_desc: 'The Raspberry Pi hosts a WireGuard server, integrated in the DMZ (192.168.30.3). It allows secure remote access to the internal network, particularly VLAN 10 (Users). Once connected, the remote user is treated as an internal workstation, benefiting from the same routing and filtering rules.',
                vpn_config_title: 'WireGuard Configuration (simplified example)',
                vpn_server_title: 'WireGuard Server (Raspberry Pi)',
                vpn_server_interface: 'Interface: wg0',
                vpn_server_addr: 'Address: 10.10.10.1/24',
                vpn_server_port: 'Listen port: 51820/UDP',
                vpn_server_peer: 'Authorized peer: 10.10.10.2/32',
                vpn_server_postup: 'Post-up: routing to 192.168.10.0/24 via firewall',
                vpn_client_title: 'Remote Client (Personal PC)',
                vpn_client_addr: 'VPN address: 10.10.10.2/32',
                vpn_client_endpoint: 'Endpoint: 24.222.10.10:51820',
                vpn_client_allowed: 'AllowedIPs: 192.168.10.0/24',
                vpn_benefits_desc: 'Thanks to this configuration:',
                vpn_benefit_1: 'The remote user can connect to VLAN 10 to access internal workstations or servers.',
                vpn_benefit_2: 'Traffic is encrypted end-to-end between the client and the Raspberry Pi.',
                vpn_benefit_3: 'The firewall authorizes UDP 51820 flow from WAN to DMZ (to Raspberry Pi).',
                
                // Security and monitoring
                security_monitoring_title: '8. Security and Monitoring',
                monitoring_1: 'VLAN 99 (Administration) maintains full access for maintenance and monitoring.',
                monitoring_2: 'The firewall provides logging of inter-zone connections and system events.',
                monitoring_3: 'VPN traffic is isolated in a dedicated logical zone, with specific rules to VLAN 10.',
                monitoring_4: 'Minimal filtering rules are applied between the DMZ and internal VLANs, limiting exposure surfaces.',
                
                // Conclusion
                conclusion_desc_full: 'The current infrastructure is functional and meets the fundamental requirements of a segmented and secure network. It is based on a clear separation between zones (WAN, DMZ, LAN, Administration) and centralized flow control by the Palo Alto firewall. The integration of WireGuard on the Raspberry Pi provides secure remote access, compliant with network administration best practices. This model now constitutes a solid foundation for learning defensive security, traffic analysis and controlled attack scenarios.'
            },
            es: {
                // Navigation
                nav_home: 'Inicio',
                nav_project: 'Nuestro Proyecto',
                nav_documentation: 'Documentación',
                nav_challenges: 'Dificultades',
                nav_contact: 'Contacto',
                
                // Page titles
                title_home: 'infra',
                title_project: 'Nuestro Proyecto - infra',
                title_documentation: 'Documentación - infra',
                title_challenges: 'Dificultades Encontradas - infra',
                title_contact: 'Contacto - infra',
                
                // Home page
                hero_title: 'Infraestructura de Red Profesional',
                hero_subtitle: 'Una solución de red moderna, segura y de alto rendimiento',
                hero_cta: 'Descubrir nuestro proyecto',
                infra_title: 'Nuestra Infraestructura',
                infra_description: 'Descubra nuestra arquitectura de red diseñada para ofrecer rendimiento, seguridad y escalabilidad a su empresa.',
                security_title: 'Seguridad Avanzada',
                security_desc: 'Protección multicapa con cortafuegos y sistemas de detección de intrusiones',
                performance_title: 'Alto Rendimiento',
                performance_desc: 'Infraestructura optimizada para tiempos de respuesta mínimos',
                scalability_title: 'Escalabilidad',
                scalability_desc: 'Arquitectura flexible que crece con sus necesidades',
                availability_title: 'Alta Disponibilidad',
                availability_desc: 'Redundancia y conmutación automática para continuidad del servicio',
                team_title: 'Los Creadores',
                team_description: 'El equipo de expertos detrás de esta infraestructura de red innovadora',
                nassim_role: 'Arquitecto de Red',
                nassim_desc: 'Experto en diseño e implementación de infraestructuras de red complejas',
                mokhtar_role: 'Ingeniero de Red',
                mokhtar_desc: 'Especialista en seguridad de red y optimización del rendimiento',
                
                // Project page
                project_title: 'Nuestro Proyecto',
                project_subtitle: 'Construir una infraestructura de red segura — de cero al dominio',
                
                // Documentation page
                doc_title: 'Documentación',
                doc_subtitle: 'Documentación completa de la infraestructura de red',
                toc_title: 'Índice',
                
                // Challenges page
                challenges_title: 'Dificultades Encontradas',
                challenges_subtitle: 'Problemas técnicos y soluciones durante la implementación de la infraestructura',
                
                // Contact page
                contact_title: 'Contáctanos',
                contact_subtitle: '¡Estamos aquí para responder a sus preguntas!',
                contact_info: 'Información de Contacto',
                contact_form_title: 'Envíanos un mensaje',
                form_name: 'Nombre completo',
                form_email: 'Email',
                form_company: 'Empresa',
                form_subject: 'Asunto',
                form_subject_select: 'Seleccione un asunto',
                form_subject_infra: 'Pregunta sobre infraestructura',
                form_subject_quote: 'Solicitud de presupuesto',
                form_subject_support: 'Soporte técnico',
                form_subject_other: 'Otro',
                form_message: 'Mensaje',
                form_submit: 'Enviar mensaje',
                
                // Footer
                footer_rights: '© 2025 Infraestructura de Red. Todos los derechos reservados.',
                footer_credits: 'Diseñado por Nassim Berkhli & El Mokhtar Boussalef',
                
                // Project page content
                project_intro: 'Desde hace algún tiempo, nos hemos propuesto un desafío: diseñar e implementar una infraestructura de red completa, desde cero. El objetivo es comprender concretamente las mejores prácticas de segmentación, enrutamiento y segurización de una red empresarial.',
                project_team: 'En el camino, Nassim se unió a mí en el proyecto. Juntos, hacemos evolucionar la infraestructura compartiendo nuestras habilidades y descubrimientos a medida que la implementamos. En última instancia, nuestro objetivo es ir más lejos: aprender a atacar y defender esta misma red, para fortalecer nuestros conocimientos en ciberseguridad.',
                objective_title: 'Objetivo del Proyecto',
                objective_desc: 'La idea inicial es simple: partir de una base de hardware accesible (PCs, un switch Cisco, un firewall Palo Alto y una Raspberry Pi) y construir un entorno de red realista. Esta maqueta nos permite manejar equipos como en un contexto profesional, manteniendo la libertad de experimentar y aprender.',
                network_structure: 'Estructura de Red',
                network_desc: 'La infraestructura se basa en la segmentación de VLANs, una práctica esencial para compartimentar flujos y limitar la propagación de posibles ataques.',
                next_step_title: 'Próximo Paso',
                next_step_desc: 'Una vez que la infraestructura esté estabilizada, planeamos someterla a pruebas de penetración controladas, analizar registros e identificar puntos de mejora para fortalecer la seguridad general de la red.',
                
                // Documentation content
                overview_title: '1. Visión General',
                overview_desc: 'Esta infraestructura de red ha sido diseñada con un objetivo educativo: comprender y aplicar las mejores prácticas de segmentación, enrutamiento y segurización de un entorno empresarial.',
                equipment_title: 'Equipos Utilizados',
                logical_components: 'Componentes Lógicos',
                conclusion_title: '9. Conclusión',
                conclusion_desc: 'La infraestructura actual es funcional y cumple con los requisitos fundamentales de una red segmentada y segura.',
                
                // Challenges content
                challenges_intro: 'Decidimos agregar una zona DMZ conectada directamente al firewall, destinada a alojar un servidor HTTP con un sitio web de prueba. El objetivo de esta zona es permitir la accesibilidad desde el exterior (WAN), manteniendo la red interna (LAN) aislada por razones de seguridad.',
                realization_title: 'Implementación',
                difficulties_title: 'Dificultades Encontradas',
                final_discovery: 'Descubrimiento Final',
                solutions_title: 'Soluciones y Mejores Prácticas Retenidas',
                
                // VLAN descriptions
                vlan_admin_title: '🔧 VLAN 99 – Administración',
                vlan_admin_desc: 'Red reservada para la gestión de equipos críticos (switch, firewall, etc.). Ninguna estación de trabajo de usuario debe tener acceso: está estrictamente aislada para evitar cualquier compromiso de las herramientas de administración.',
                vlan_collab_title: '👥 VLAN 10 – Colaboradores',
                vlan_collab_desc: 'Espacio de trabajo principal, destinado a estaciones de trabajo de usuarios (PCs de estudiantes o colaboradores). Esta VLAN no se comunica directamente con servidores, excepto a través de servicios explícitamente autorizados, como HTTP o HTTPS.',
                vlan_servers_title: '🖥️ VLAN 20 – Servidores',
                vlan_servers_desc: 'Red que agrupa servidores internos (aplicaciones, bases de datos, servicios compartidos, etc.). Está separada de las estaciones de trabajo cliente para fortalecer la seguridad y el control de flujo.',
                vlan_dmz_title: '🌐 DMZ',
                vlan_dmz_desc: 'Se ha agregado una zona desmilitarizada (DMZ) para alojar servicios accesibles desde el exterior. Esta zona intermedia permite limitar la exposición de la red interna mientras proporciona servicios públicos.',
                
                // Challenges page detailed content
                realization_desc: 'El objetivo era crear reglas de seguridad distintas para cada VLAN, y controlar precisamente los flujos entre VLANs (inter-VLAN). Inicialmente, los resultados no eran los esperados:',
                diagnostic_error_title: '🔍 Error de diagnóstico inicial de enrutamiento',
                diagnostic_error_desc: 'Al principio, el router virtual por defecto del Palo Alto parecía incapaz de manejar el tráfico entre VLANs. En realidad, el enrutamiento funcionaba perfectamente — era un error de configuración en la configuración de interfaces y zonas lo que impedía la comunicación.',
                final_discovery_desc: 'Después del análisis y verificación completa de configuraciones, resultó que:',
                router_working_title: '✅ Router virtual funcional',
                router_working_desc: 'El router virtual por defecto funcionaba perfectamente.',
                config_errors_title: '⚠️ Errores de configuración',
                config_errors_desc: 'El problema provenía únicamente de errores en la configuración manual.',
                solution_1: 'Conservar el router virtual por defecto para gestionar el tráfico inter-VLAN.',
                solution_2: 'Crear una zona distinta para cada VLAN para beneficiarse de políticas de seguridad independientes.',
                solution_3: 'Activar sistemáticamente los logs de sesión en cada regla de seguridad para facilitar el diagnóstico.',
                solution_4: 'Verificar las asociaciones interfaz → zona → router virtual antes de sospechar un problema de enrutamiento.',
                solution_5: 'Documentar cada modificación para evitar inconsistencias futuras.',
                
                // Documentation detailed content
                toc_overview: 'Visión general',
                toc_logical_arch: 'Arquitectura lógica',
                toc_switch_config: 'Configuración del switch',
                toc_external_addressing: 'Direccionamiento externo',
                toc_security_rules: 'Reglas de seguridad — Firewall Palo Alto',
                toc_nat: 'Traducción de direcciones de red (NAT)',
                toc_vpn_integration: 'Integración VPN WireGuard',
                toc_security_monitoring: 'Seguridad y supervisión',
                toc_conclusion: 'Conclusión',
                equipment_palo_alto: '1 firewall <strong>Palo Alto</strong> (punto central de enrutamiento, filtrado y NAT)',
                equipment_cisco: '1 switch <strong>Cisco Catalyst 2960</strong> (L2)',
                equipment_raspberry: '1 <strong>Raspberry Pi</strong> dedicada al VPN WireGuard',
                equipment_http_server: '1 <strong>servidor HTTP</strong> alojado en la DMZ',
                equipment_client_pcs: 'Varias <strong>estaciones de trabajo cliente</strong> distribuidas en VLANs internas',
                logical_vlans: '3 VLANs internas: Usuarios, Servidores, Administración',
                logical_dmz: '1 zona DMZ que aloja servicios expuestos (HTTP y VPN)',
                logical_public_ip: '1 dirección pública temporal para conectividad externa',
                overview_desc_extended: 'Esta infraestructura de red ha sido diseñada con un objetivo educativo: comprender y aplicar las mejores prácticas de segmentación, enrutamiento y segurización de un entorno empresarial. Se basa en varios equipos físicos, lo que permite simular una red completa, desde la capa de acceso hasta la seguridad perimetral.',
                routing_control_desc: 'Todo el enrutamiento inter-VLAN y la seguridad son gestionados por el firewall Palo Alto, asegurando un control centralizado de flujos.',
                
                // Architecture section
                logical_arch_title: '2. Arquitectura Lógica',
                zones_table_title: 'Zonas Principales',
                zone_col: 'Zona',
                description_col: 'Descripción',
                subnet_col: 'Subred',
                hosts_col: 'Hosts de Ejemplo',
                wan_zone: 'WAN',
                wan_desc: 'Conexión a Internet vía dirección pública',
                wan_subnet: '24.222.10.0/30',
                wan_hosts: 'Router Internet: 24.222.10.1<br>Firewall WAN: 24.222.10.2',
                dmz_zone: 'DMZ',
                dmz_desc: 'Zona expuesta a conexiones externas',
                dmz_subnet: '192.168.30.0/30',
                dmz_hosts: 'Servidor HTTP: 192.168.30.2<br>Raspberry Pi (VPN): 192.168.30.3',
                vlan10_zone: 'VLAN 10 – Usuarios',
                vlan10_desc: 'Estaciones de trabajo cliente y máquinas colaborativas',
                vlan10_subnet: '192.168.10.0/24',
                vlan10_hosts: 'PC1: 192.168.10.10<br>PC2: 192.168.10.11',
                vlan20_zone: 'VLAN 20 – Servidores',
                vlan20_desc: 'Servidores internos no expuestos',
                vlan20_subnet: '192.168.20.0/30',
                vlan20_hosts: 'NAS: 192.168.20.2',
                vlan99_zone: 'VLAN 99 – Admin',
                vlan99_desc: 'Gestión de equipos y supervisión',
                vlan99_subnet: '192.168.99.0/30',
                vlan99_hosts: 'Estación Admin: 192.168.99.2<br>Firewall: 192.168.99.1',
                
                // Continue with key translations...
                vlans_internal_title: 'VLANs Internas',
                vlan10_details_title: 'VLAN 10 – Usuarios',
                vlan10_subnet_detail: 'Subred: 192.168.10.0/24',
                vlan10_gateway: 'Puerta de enlace: 192.168.10.1',
                vlan10_role: 'Rol: estaciones de trabajo de usuarios y máquinas colaborativas',
                vlan10_attribution: 'Asignación: DHCP',
                vlan10_range: 'Rango dinámico: 192.168.10.2 – 192.168.10.99',
                vlan20_details_title: 'VLAN 20 – Servidores',
                vlan20_subnet_detail: 'Subred: 192.168.20.0/30',
                vlan20_gateway: 'Puerta de enlace: 192.168.20.1',
                vlan20_role: 'Rol: alojamiento de servidores internos (NAS, aplicaciones internas)',
                vlan20_attribution: 'Asignación: estática',
                vlan99_details_title: 'VLAN 99 – Administración',
                vlan99_subnet_detail: 'Subred: 192.168.99.0/30',
                vlan99_gateway: 'Puerta de enlace: 192.168.99.1',
                vlan99_role: 'Rol: estaciones de trabajo de administradores y supervisión',
                vlan99_attribution: 'Asignación: estática',
                vlan99_access: 'Acceso: completo a todas las zonas',
                switch_config_title: '3. Configuración del Switch',
                switch_desc_1: 'El switch Cisco Catalyst 2960 proporciona segmentación lógica de red. Cada VLAN está asociada con una subred distinta y transportada a través de un enlace troncal al firewall Palo Alto.',
                switch_desc_2: 'Los puertos dedicados a estaciones de trabajo de usuarios están en modo acceso, asignados a la VLAN correspondiente.',
                switch_desc_3: 'El puerto troncal conectado al firewall transporta las VLANs 10, 20, 30 y 99.',
                switch_desc_4: 'No se realiza enrutamiento en el switch, de acuerdo con el principio de enrutamiento centralizado a través del firewall.',
                external_addr_title: '4. Direccionamiento Externo',
                public_addr: 'Dirección pública de red (temporal): 24.222.10.1',
                firewall_wan: 'Dirección WAN del firewall: 24.222.10.2',
                exposed_service: 'Servicio expuesto desde Internet: 24.222.10.10 (redirigido a DMZ)',
                security_rules_title: '5. Reglas de Seguridad — Firewall Palo Alto',
                security_desc: 'El firewall es el corazón de la red: proporciona enrutamiento inter-VLAN, control de acceso y traducción de direcciones (NAT).',
                general_principles_title: 'Principios Generales',
                principle_1: 'Cada VLAN corresponde a una zona lógica del firewall.',
                principle_2: 'Las comunicaciones inter-zona están autorizadas solo según las necesidades del negocio.',
                principle_3: 'La VLAN Admin tiene acceso completo a todas las zonas.',
                principle_4: 'Las comunicaciones entre zonas no definidas explícitamente están bloqueadas por defecto.',
                security_policy_title: 'Política de Seguridad (reglas principales)',
                rule_name_col: 'Nombre',
                source_zone_col: 'Zona Origen',
                dest_zone_col: 'Zona Destino',
                service_col: 'Servicio Autorizado',
                action_col: 'Acción',
                nat_title: '6. Traducción de Direcciones de Red (NAT)',
                nat_objectives_title: 'Objetivos',
                nat_obj_1: 'Hacer accesible el servidor HTTP alojado en la DMZ desde Internet.',
                nat_obj_2: 'Permitir a los administradores acceder a Internet para actualizaciones y supervisión.',
                nat_configs_title: 'Configuraciones',
                nat_static_title: 'NAT estático (WAN → DMZ)',
                nat_static_source: 'Origen: WAN (cualquier origen)',
                nat_static_dest: 'Destino: 24.222.10.10',
                nat_static_translation: 'Traducción: 192.168.30.2 (servidor HTTP)',
                nat_static_ports: 'Puertos: TCP/80 y TCP/443',
                nat_dynamic_title: 'NAT dinámico (PAT) – Admin → WAN',
                nat_dynamic_source: 'Origen: 192.168.99.0/30',
                nat_dynamic_dest: 'Destino: Internet',
                nat_dynamic_translation: 'Traducción: dirección pública del firewall + puertos dinámicos',
                vpn_title: '7. Integración VPN WireGuard',
                vpn_desc: 'La Raspberry Pi aloja un servidor WireGuard, integrado en la DMZ (192.168.30.3). Permite acceso remoto seguro a la red interna, particularmente VLAN 10 (Usuarios). Una vez conectado, el usuario remoto es tratado como una estación de trabajo interna, beneficiándose de las mismas reglas de enrutamiento y filtrado.',
                vpn_config_title: 'Configuración WireGuard (ejemplo simplificado)',
                vpn_server_title: 'Servidor WireGuard (Raspberry Pi)',
                vpn_server_interface: 'Interfaz: wg0',
                vpn_server_addr: 'Dirección: 10.10.10.1/24',
                vpn_server_port: 'Puerto de escucha: 51820/UDP',
                vpn_server_peer: 'Peer autorizado: 10.10.10.2/32',
                vpn_server_postup: 'Post-up: enrutamiento a 192.168.10.0/24 vía firewall',
                vpn_client_title: 'Cliente Remoto (PC personal)',
                vpn_client_addr: 'Dirección VPN: 10.10.10.2/32',
                vpn_client_endpoint: 'Endpoint: 24.222.10.10:51820',
                vpn_client_allowed: 'AllowedIPs: 192.168.10.0/24',
                vpn_benefits_desc: 'Gracias a esta configuración:',
                vpn_benefit_1: 'El usuario remoto puede conectarse a VLAN 10 para acceder a estaciones de trabajo o servidores internos.',
                vpn_benefit_2: 'El tráfico está cifrado de extremo a extremo entre el cliente y la Raspberry Pi.',
                vpn_benefit_3: 'El firewall autoriza el flujo UDP 51820 desde WAN a DMZ (hacia Raspberry Pi).',
                security_monitoring_title: '8. Seguridad y Supervisión',
                monitoring_1: 'VLAN 99 (Administración) mantiene acceso completo para mantenimiento y supervisión.',
                monitoring_2: 'El firewall proporciona registro de conexiones inter-zona y eventos del sistema.',
                monitoring_3: 'El tráfico VPN está aislado en una zona lógica dedicada, con reglas específicas hacia VLAN 10.',
                monitoring_4: 'Se aplican reglas de filtrado mínimas entre la DMZ y VLANs internas, limitando las superficies de exposición.',
                conclusion_desc_full: 'La infraestructura actual es funcional y cumple con los requisitos fundamentales de una red segmentada y segura. Se basa en una separación clara entre zonas (WAN, DMZ, LAN, Administración) y control centralizado de flujos por el firewall Palo Alto. La integración de WireGuard en la Raspberry Pi proporciona acceso remoto seguro, conforme a las mejores prácticas de administración de red. Esta maqueta constituye ahora una base sólida para el aprendizaje de la seguridad defensiva, análisis de tráfico y escenarios de ataque controlados.'
            }
        };

        this.routes = {
            'home': this.renderHome.bind(this),
            'project': this.renderProject.bind(this),
            'documentation': this.renderDocumentation.bind(this),
            'challenges': this.renderChallenges.bind(this),
            'contact': this.renderContact.bind(this)
        };
        
        this.currentRoute = 'home';
        this.app = document.getElementById('app');
        this.navLinks = null; // We'll set this after DOM is ready
        this.loading = document.getElementById('loading');
        
        this.init();
    }
    
    t(key) {
        const translation = this.translations[this.currentLanguage][key];
        if (!translation) {
            console.warn(`Translation missing for key: ${key} in language: ${this.currentLanguage}`);
            return key;
        }
        return translation;
    }
    
    changeLanguage(lang) {
        this.currentLanguage = lang;
        
        // Update language dropdown button
        const dropdownBtn = document.getElementById('langDropdownBtn');
        const langOptions = document.querySelectorAll('.lang-option');
        
        // Language names mapping
        const langNames = {
            'fr': { flag: '🇫🇷', name: 'Français' },
            'en': { flag: '🇬🇧', name: 'English' },
            'es': { flag: '🇪🇸', name: 'Español' }
        };
        
        // Update dropdown button
        if (dropdownBtn && langNames[lang]) {
            dropdownBtn.querySelector('.lang-flag').textContent = langNames[lang].flag;
            dropdownBtn.querySelector('.lang-name').textContent = langNames[lang].name;
        }
        
        // Update active state on options
        langOptions.forEach(option => {
            option.classList.remove('active');
            if (option.getAttribute('data-lang') === lang) {
                option.classList.add('active');
            }
        });
        
        // Close dropdown
        const dropdownMenu = document.getElementById('langDropdownMenu');
        if (dropdownMenu) {
            dropdownMenu.classList.remove('show');
            dropdownBtn.classList.remove('active');
        }
        
        // Update navigation
        this.updateNavigation();
        
        // Reload current page content
        this.loadRoute(this.currentRoute);
        
        // Update footer
        this.updateFooter();
    }
    
    updateNavigation() {
        const navItems = [
            { route: 'home', key: 'nav_home' },
            { route: 'project', key: 'nav_project' },
            { route: 'documentation', key: 'nav_documentation' },
            { route: 'challenges', key: 'nav_challenges' },
            { route: 'contact', key: 'nav_contact' }
        ];
        
        navItems.forEach(item => {
            // Only update navigation links in .nav-links, not the logo
            const navLink = document.querySelector(`.nav-links [data-route="${item.route}"]`);
            if (navLink) {
                navLink.textContent = this.t(item.key);
            }
        });
        
        // Update logo text separately if needed
        const logoText = document.querySelector('.logo-text');
        if (logoText) {
            logoText.textContent = 'infra'; // Keep the logo text constant
        }
    }
    
    updateFooter() {
        const footer = document.querySelector('.footer');
        if (footer) {
            footer.innerHTML = `
                <div class="container">
                    <div class="footer-content">
                        <div class="footer-left">
                            <div class="footer-flags">
                                <img src="img/mauritanie.png" alt="Mauritanie" class="footer-flag" title="Mauritanie">
                                <img src="img/maroc.png" alt="Maroc" class="footer-flag" title="Maroc">
                                <img src="img/france.png" alt="France" class="footer-flag" title="France">
                            </div>
                        </div>
                        <div class="footer-center">
                            <p>${this.t('footer_rights')}</p>
                            <p class="footer-credits">${this.t('footer_credits')}</p>
                        </div>
                        <div class="footer-right">
                            <div class="footer-logos">
                                <a href="https://www.epita.fr" target="_blank" rel="noopener noreferrer" class="footer-logo-link" title="EPITA">
                                    <img src="img/Epita.png" alt="EPITA" class="footer-logo">
                                </a>
                                <img src="img/tcom-dos-blanc.png" alt="TCOM" class="footer-logo">
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    init() {
        console.log('Initializing SPA...');
        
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
        
        console.log('SPA initialized');
    }
    
    getRouteFromHash() {
        const hash = window.location.hash.slice(1);
        return hash || 'home';
    }
    
    setupNavigation() {
        // Get nav links after DOM is ready
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = link.getAttribute('data-route');
                this.navigateTo(route);
            });
        });
        
        // Logo navigation
        const logoLink = document.querySelector('.logo-link');
        if (logoLink) {
            logoLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateTo('home');
            });
        }
        
        // Language selector dropdown
        const langDropdownBtn = document.getElementById('langDropdownBtn');
        const langDropdownMenu = document.getElementById('langDropdownMenu');
        const langOptions = document.querySelectorAll('.lang-option');
        
        // Toggle dropdown
        if (langDropdownBtn) {
            langDropdownBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                langDropdownMenu.classList.toggle('show');
                langDropdownBtn.classList.toggle('active');
            });
        }
        
        // Language option click
        langOptions.forEach(option => {
            option.addEventListener('click', () => {
                const lang = option.getAttribute('data-lang');
                this.changeLanguage(lang);
            });
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.language-selector')) {
                langDropdownMenu.classList.remove('show');
                langDropdownBtn.classList.remove('active');
            }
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
        const navRight = document.querySelector('.nav-right');
        
        mobileToggle.addEventListener('click', () => {
            navRight.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navRight.classList.remove('active');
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
        if (this.navLinks) {
            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-route') === route) {
                    link.classList.add('active');
                }
            });
        }
    }
    
    updatePageTitle(route) {
        const titleKeys = {
            'home': 'title_home',
            'project': 'title_project',
            'documentation': 'title_documentation',
            'challenges': 'title_challenges',
            'contact': 'title_contact'
        };
        document.title = this.t(titleKeys[route]) || this.t('title_home');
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
        console.log('Rendering home page...');
        return `
            <section class="hero">
                <div class="container">
                    <div class="hero-content">
                        <h1 class="hero-title">${this.t('hero_title')}</h1>
                        <p class="hero-subtitle">${this.t('hero_subtitle')}</p>
                        <a href="#project" class="cta-button">${this.t('hero_cta')}</a>
                    </div>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <h2 class="section-title">${this.t('infra_title')}</h2>
                    <p class="section-description">
                        ${this.t('infra_description')}
                    </p>
                    <div class="infra-image-container">
                        <img src="img/infra.png" alt="Infrastructure Réseau" class="infra-image">
                    </div>
                    <div class="features-grid">
                        <div class="feature-card">
                            <div class="feature-icon">🔒</div>
                            <h3>${this.t('security_title')}</h3>
                            <p>${this.t('security_desc')}</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">⚡</div>
                            <h3>${this.t('performance_title')}</h3>
                            <p>${this.t('performance_desc')}</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">📈</div>
                            <h3>${this.t('scalability_title')}</h3>
                            <p>${this.t('scalability_desc')}</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🔄</div>
                            <h3>${this.t('availability_title')}</h3>
                            <p>${this.t('availability_desc')}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section class="team">
                <div class="container">
                    <h2 class="section-title">${this.t('team_title')}</h2>
                    <p class="section-description">
                        ${this.t('team_description')}
                    </p>
                    <div class="team-content">
                        <div class="team-image-container">
                            <img src="img/creators.jpg" alt="Créateurs du réseau" class="team-image">
                        </div>
                        <div class="team-info">
                            <div class="creator-card">
                                <h3>Nassim Berkhli</h3>
                                <p class="role">${this.t('nassim_role')}</p>
                                <p class="description">${this.t('nassim_desc')}</p>
                            </div>
                            <div class="creator-card">
                                <h3>El Mokhtar Boussalef</h3>
                                <p class="role">${this.t('mokhtar_role')}</p>
                                <p class="description">${this.t('mokhtar_desc')}</p>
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
                    <h1 class="page-title">${this.t('project_title')}</h1>
                    <p class="page-subtitle">${this.t('project_subtitle')}</p>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <article class="blog-article">
                        <div class="article-content">
                            <p class="intro-text">
                                ${this.t('project_intro')}
                            </p>
                            
                            <p>
                                ${this.t('project_team')}
                            </p>

                            <h2>${this.t('objective_title')}</h2>
                            <p>
                                ${this.t('objective_desc')}
                            </p>

                            <h2>${this.t('network_structure')}</h2>
                            <p>${this.t('network_desc')}</p>

                            <div class="infra-image-container">
                                <img src="img/infra.png" alt="Infrastructure Réseau" class="infra-image">
                            </div>

                            <div class="vlans-grid">
                                <div class="vlan-card">
                                    <h3>${this.t('vlan_admin_title')}</h3>
                                    <p>${this.t('vlan_admin_desc')}</p>
                                </div>

                                <div class="vlan-card">
                                    <h3>${this.t('vlan_collab_title')}</h3>
                                    <p>${this.t('vlan_collab_desc')}</p>
                                </div>

                                <div class="vlan-card">
                                    <h3>${this.t('vlan_servers_title')}</h3>
                                    <p>${this.t('vlan_servers_desc')}</p>
                                </div>

                                <div class="vlan-card">
                                    <h3>${this.t('vlan_dmz_title')}</h3>
                                    <p>${this.t('vlan_dmz_desc')}</p>
                                </div>
                            </div>

                            <div class="next-steps">
                                <h2>${this.t('next_step_title')}</h2>
                                <p>
                                    ${this.t('next_step_desc')}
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
                    <h1 class="page-title">${this.t('doc_title')}</h1>
                    <p class="page-subtitle">${this.t('doc_subtitle')}</p>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <article class="blog-article">
                        <div class="article-content">
                            <!-- Sommaire -->
                            <div class="table-of-contents">
                                <h2>${this.t('toc_title')}</h2>
                                <ol class="toc-list">
                                    <li><a href="#vue-ensemble">${this.t('toc_overview')}</a></li>
                                    <li><a href="#architecture-logique">${this.t('toc_logical_arch')}</a></li>
                                    <li><a href="#configuration-switch">${this.t('toc_switch_config')}</a></li>
                                    <li><a href="#adressage-externe">${this.t('toc_external_addressing')}</a></li>
                                    <li><a href="#regles-securite">${this.t('toc_security_rules')}</a></li>
                                    <li><a href="#traduction-adresses">${this.t('toc_nat')}</a></li>
                                    <li><a href="#integration-vpn">${this.t('toc_vpn_integration')}</a></li>
                                    <li><a href="#securite-supervision">${this.t('toc_security_monitoring')}</a></li>
                                    <li><a href="#conclusion">${this.t('toc_conclusion')}</a></li>
                                </ol>
                            </div>

                            <h2 id="vue-ensemble">${this.t('overview_title')}</h2>
                            <p>
                                ${this.t('overview_desc_extended')}
                            </p>

                            <h3>${this.t('equipment_title')}</h3>
                            <ul>
                                <li>${this.t('equipment_palo_alto')}</li>
                                <li>${this.t('equipment_cisco')}</li>
                                <li>${this.t('equipment_raspberry')}</li>
                                <li>${this.t('equipment_http_server')}</li>
                                <li>${this.t('equipment_client_pcs')}</li>
                            </ul>

                            <h3>${this.t('logical_components')}</h3>
                            <ul>
                                <li>${this.t('logical_vlans')}</li>
                                <li>${this.t('logical_dmz')}</li>
                                <li>${this.t('logical_public_ip')}</li>
                            </ul>
                            <p>${this.t('routing_control_desc')}</p>

                            <h2 id="architecture-logique">${this.t('logical_arch_title')}</h2>
                            
                            <h3>${this.t('zones_table_title')}</h3>
                            <div class="table-container">
                                <table class="doc-table">
                                    <thead>
                                        <tr>
                                            <th>${this.t('zone_col')}</th>
                                            <th>${this.t('description_col')}</th>
                                            <th>${this.t('subnet_col')}</th>
                                            <th>${this.t('hosts_col')}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>${this.t('wan_zone')}</strong></td>
                                            <td>${this.t('wan_desc')}</td>
                                            <td>${this.t('wan_subnet')}</td>
                                            <td>${this.t('wan_hosts')}</td>
                                        </tr>
                                        <tr>
                                            <td><strong>${this.t('dmz_zone')}</strong></td>
                                            <td>${this.t('dmz_desc')}</td>
                                            <td>${this.t('dmz_subnet')}</td>
                                            <td>${this.t('dmz_hosts')}</td>
                                        </tr>
                                        <tr>
                                            <td><strong>${this.t('vlan10_zone')}</strong></td>
                                            <td>${this.t('vlan10_desc')}</td>
                                            <td>${this.t('vlan10_subnet')}</td>
                                            <td>${this.t('vlan10_hosts')}</td>
                                        </tr>
                                        <tr>
                                            <td><strong>${this.t('vlan20_zone')}</strong></td>
                                            <td>${this.t('vlan20_desc')}</td>
                                            <td>${this.t('vlan20_subnet')}</td>
                                            <td>${this.t('vlan20_hosts')}</td>
                                        </tr>
                                        <tr>
                                            <td><strong>${this.t('vlan99_zone')}</strong></td>
                                            <td>${this.t('vlan99_desc')}</td>
                                            <td>${this.t('vlan99_subnet')}</td>
                                            <td>${this.t('vlan99_hosts')}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3>${this.t('vlans_internal_title')}</h3>
                            
                            <div class="vlan-details">
                                <h4>${this.t('vlan10_details_title')}</h4>
                                <ul>
                                    <li>${this.t('vlan10_subnet_detail')}</li>
                                    <li>${this.t('vlan10_gateway')}</li>
                                    <li>${this.t('vlan10_role')}</li>
                                    <li>${this.t('vlan10_attribution')}</li>
                                    <li>${this.t('vlan10_range')}</li>
                                </ul>

                                <h4>${this.t('vlan20_details_title')}</h4>
                                <ul>
                                    <li>${this.t('vlan20_subnet_detail')}</li>
                                    <li>${this.t('vlan20_gateway')}</li>
                                    <li>${this.t('vlan20_role')}</li>
                                    <li>${this.t('vlan20_attribution')}</li>
                                </ul>

                                <h4>${this.t('vlan99_details_title')}</h4>
                                <ul>
                                    <li>${this.t('vlan99_subnet_detail')}</li>
                                    <li>${this.t('vlan99_gateway')}</li>
                                    <li>${this.t('vlan99_role')}</li>
                                    <li>${this.t('vlan99_attribution')}</li>
                                    <li>${this.t('vlan99_access')}</li>
                                </ul>
                            </div>

                            <h2 id="configuration-switch">${this.t('switch_config_title')}</h2>
                            <p>${this.t('switch_desc_1')}</p>
                            <ul>
                                <li>${this.t('switch_desc_2')}</li>
                                <li>${this.t('switch_desc_3')}</li>
                                <li>${this.t('switch_desc_4')}</li>
                            </ul>

                            <h2 id="adressage-externe">${this.t('external_addr_title')}</h2>
                            <ul>
                                <li>${this.t('public_addr')}</li>
                                <li>${this.t('firewall_wan')}</li>
                                <li>${this.t('exposed_service')}</li>
                            </ul>

                            <h2 id="regles-securite">${this.t('security_rules_title')}</h2>
                            <p>${this.t('security_desc')}</p>

                            <h3>${this.t('general_principles_title')}</h3>
                            <ul>
                                <li>${this.t('principle_1')}</li>
                                <li>${this.t('principle_2')}</li>
                                <li>${this.t('principle_3')}</li>
                                <li>${this.t('principle_4')}</li>
                            </ul>

                            <h3>${this.t('security_policy_title')}</h3>
                            <div class="table-container">
                                <table class="doc-table">
                                    <thead>
                                        <tr>
                                            <th>${this.t('rule_name_col')}</th>
                                            <th>${this.t('source_zone_col')}</th>
                                            <th>${this.t('dest_zone_col')}</th>
                                            <th>${this.t('service_col')}</th>
                                            <th>${this.t('action_col')}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Admin-to-all</td>
                                            <td>Admin</td>
                                            <td>Any</td>
                                            <td>Any</td>
                                            <td>Allow</td>
                                        </tr>
                                        <tr>
                                            <td>All-to-admin</td>
                                            <td>Any</td>
                                            <td>Admin</td>
                                            <td>Any</td>
                                            <td>Deny</td>
                                        </tr>
                                        <tr>
                                            <td>Users-to-servers</td>
                                            <td>Users</td>
                                            <td>Servers</td>
                                            <td>Ping, FTP</td>
                                            <td>Allow</td>
                                        </tr>
                                        <tr>
                                            <td>Servers-to-users</td>
                                            <td>Servers</td>
                                            <td>Users</td>
                                            <td>Ping, FTP</td>
                                            <td>Allow</td>
                                        </tr>
                                        <tr>
                                            <td>DMZ-to-WAN</td>
                                            <td>DMZ</td>
                                            <td>WAN</td>
                                            <td>Any</td>
                                            <td>Allow</td>
                                        </tr>
                                        <tr>
                                            <td>WAN-to-DMZ</td>
                                            <td>WAN</td>
                                            <td>DMZ</td>
                                            <td>HTTP, HTTPS</td>
                                            <td>Allow</td>
                                        </tr>
                                        <tr>
                                            <td>Intrazone</td>
                                            <td>Same Zone</td>
                                            <td>Same Zone</td>
                                            <td>Any</td>
                                            <td>Allow</td>
                                        </tr>
                                        <tr>
                                            <td>Interzone-default</td>
                                            <td>Any</td>
                                            <td>Any</td>
                                            <td>Any</td>
                                            <td>Deny</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h2 id="traduction-adresses">${this.t('nat_title')}</h2>
                            
                            <h3>${this.t('nat_objectives_title')}</h3>
                            <ul>
                                <li>${this.t('nat_obj_1')}</li>
                                <li>${this.t('nat_obj_2')}</li>
                            </ul>

                            <h3>${this.t('nat_configs_title')}</h3>
                            
                            <h4>${this.t('nat_static_title')}</h4>
                            <ul>
                                <li>${this.t('nat_static_source')}</li>
                                <li>${this.t('nat_static_dest')}</li>
                                <li>${this.t('nat_static_translation')}</li>
                                <li>${this.t('nat_static_ports')}</li>
                            </ul>

                            <h4>${this.t('nat_dynamic_title')}</h4>
                            <ul>
                                <li>${this.t('nat_dynamic_source')}</li>
                                <li>${this.t('nat_dynamic_dest')}</li>
                                <li>${this.t('nat_dynamic_translation')}</li>
                            </ul>

                            <h2 id="integration-vpn">${this.t('vpn_title')}</h2>
                            <p>${this.t('vpn_desc')}</p>

                            <h3>${this.t('vpn_config_title')}</h3>
                            
                            <h4>${this.t('vpn_server_title')}</h4>
                            <ul>
                                <li>${this.t('vpn_server_interface')}</li>
                                <li>${this.t('vpn_server_addr')}</li>
                                <li>${this.t('vpn_server_port')}</li>
                                <li>${this.t('vpn_server_peer')}</li>
                                <li>${this.t('vpn_server_postup')}</li>
                            </ul>

                            <h4>${this.t('vpn_client_title')}</h4>
                            <ul>
                                <li>${this.t('vpn_client_addr')}</li>
                                <li>${this.t('vpn_client_endpoint')}</li>
                                <li>${this.t('vpn_client_allowed')}</li>
                            </ul>

                            <p>${this.t('vpn_benefits_desc')}</p>
                            <ul>
                                <li>${this.t('vpn_benefit_1')}</li>
                                <li>${this.t('vpn_benefit_2')}</li>
                                <li>${this.t('vpn_benefit_3')}</li>
                            </ul>

                            <h2 id="securite-supervision">${this.t('security_monitoring_title')}</h2>
                            <ul>
                                <li>${this.t('monitoring_1')}</li>
                                <li>${this.t('monitoring_2')}</li>
                                <li>${this.t('monitoring_3')}</li>
                                <li>${this.t('monitoring_4')}</li>
                            </ul>

                            <div class="next-steps">
                                <h2 id="conclusion">${this.t('conclusion_title')}</h2>
                                <p>
                                    ${this.t('conclusion_desc_full')}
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
                    <h1 class="page-title">${this.t('challenges_title')}</h1>
                    <p class="page-subtitle">${this.t('challenges_subtitle')}</p>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <article class="blog-article">
                        <div class="article-content">
                            <p class="intro-text">
                                ${this.t('challenges_intro')}
                            </p>

                            <h2>${this.t('realization_title')}</h2>
                            <p>
                                ${this.t('realization_desc')}
                            </p>

                            <h2>${this.t('difficulties_title')}</h2>
                            <div class="difficulty-section">
                                <h3>${this.t('diagnostic_error_title')}</h3>
                                <p>
                                    ${this.t('diagnostic_error_desc')}
                                </p>
                            </div>

                            <h2>${this.t('final_discovery')}</h2>
                            <p>${this.t('final_discovery_desc')}</p>
                            
                            <div class="discovery-grid">
                                <div class="discovery-card success">
                                    <h4>${this.t('router_working_title')}</h4>
                                    <p>${this.t('router_working_desc')}</p>
                                </div>
                                <div class="discovery-card warning">
                                    <h4>${this.t('config_errors_title')}</h4>
                                    <p>${this.t('config_errors_desc')}</p>
                                </div>
                            </div>

                            <div class="next-steps">
                                <h2>${this.t('solutions_title')}</h2>
                                <ul>
                                    <li>${this.t('solution_1')}</li>
                                    <li>${this.t('solution_2')}</li>
                                    <li>${this.t('solution_3')}</li>
                                    <li>${this.t('solution_4')}</li>
                                    <li>${this.t('solution_5')}</li>
                                </ul>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
                <div class="container">
                    <article class="blog-article">
                        <div class="article-content">
                            <!-- Sommaire -->
                            <div class="table-of-contents">
                                <h2>${this.t('toc_title')}</h2>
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
                    <h1 class="page-title">${this.t('challenges_title')}</h1>
                    <p class="page-subtitle">${this.t('challenges_subtitle')}</p>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <article class="blog-article">
                        <div class="article-content">
                            <p class="intro-text">
                                ${this.t('challenges_intro')}
                            </p>

                            <h2>${this.t('realization_title')}</h2>
                            <p>
                                ${this.t('realization_desc')}
                            </p>

                            <h2>${this.t('difficulties_title')}</h2>

                            <div class="difficulty-section">
                                <h3>🔍 Diagnostic initial erroné du routage</h3>
                                <p>
                                    Au départ, le routeur virtuel par défaut du Palo Alto semblait incapable de gérer le trafic entre VLANs.
                                    En réalité, le routage fonctionnait parfaitement — c'est une erreur de manipulation dans la configuration des interfaces et zones qui empêchait la communication.
                                    Les sous-interfaces n'étaient pas toutes correctement associées à leurs zones respectives, ce qui bloquait les flux inter-VLAN.
                                </p>
                            </div>

                            <div class="difficulty-section">
                                <h3>${this.t('diagnostic_error_title')}</h3>
                                <p>
                                    ${this.t('diagnostic_error_desc')}
                                </p>
                            </div>

                            <h2>${this.t('final_discovery')}</h2>
                            <p>${this.t('final_discovery_desc')}</p>
                            
                            <div class="discovery-grid">
                                <div class="discovery-card success">
                                    <h4>${this.t('router_working_title')}</h4>
                                    <p>${this.t('router_working_desc')}</p>
                                </div>
                                <div class="discovery-card warning">
                                    <h4>${this.t('config_errors_title')}</h4>
                                    <p>${this.t('config_errors_desc')}</p>
                                </div>
                            </div>

                            <div class="next-steps">
                                <h2>${this.t('solutions_title')}</h2>
                                <ul>
                                    <li>${this.t('solution_1')}</li>
                                    <li>${this.t('solution_2')}</li>
                                    <li>${this.t('solution_3')}</li>
                                    <li>${this.t('solution_4')}</li>
                                    <li>${this.t('solution_5')}</li>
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
                    <h1 class="page-title">${this.t('contact_title')}</h1>
                    <p class="page-subtitle">${this.t('contact_subtitle')}</p>
                </div>
            </section>

            <section class="content-section">
                <div class="container">
                    <div class="contact-grid">
                        <div class="contact-info">
                            <h2>${this.t('contact_info')}</h2>
                            <div class="contact-item">
                                <h3>📧 Email</h3>
                                <p>elmokhtar.boussalef@outlook.fr</p>
                                <p>nassim.berkhli@epita.fr</p>
                            </div>
                            <div class="contact-item">
                                <h3>📞 ${this.currentLanguage === 'es' ? 'Teléfono' : this.currentLanguage === 'en' ? 'Phone' : 'Téléphone'}</h3>
                                <p>+33 1 84 07 16 00</p>
                            </div>
                            <div class="contact-item">
                                <h3>📍 ${this.currentLanguage === 'es' ? 'Dirección' : this.currentLanguage === 'en' ? 'Address' : 'Adresse'}</h3>
                                <p>14-16 Rue Voltaire<br>94270 Le Kremlin-Bicêtre, France</p>
                            </div>
                            <div class="contact-item">
                                <h3>🕒 ${this.currentLanguage === 'es' ? 'Horarios' : this.currentLanguage === 'en' ? 'Hours' : 'Horaires'}</h3>
                                <p>${this.currentLanguage === 'es' ? 'Lunes - Viernes : 9h00 - 18h00<br>Soporte 24h/7d disponible' : this.currentLanguage === 'en' ? 'Monday - Friday : 9h00 - 18h00<br>24/7 support available' : 'Lundi - Vendredi : 9h00 - 18h00<br>Support 24h/7j disponible'}</p>
                            </div>
                        </div>
                        
                        <div class="contact-form-container">
                            <h2>${this.t('contact_form_title')}</h2>
                            <form class="contact-form" id="contactForm">
                                <div class="form-group">
                                    <label for="name">${this.t('form_name')}</label>
                                    <input type="text" id="name" name="name" required>
                                </div>
                                <div class="form-group">
                                    <label for="email">${this.t('form_email')}</label>
                                    <input type="email" id="email" name="email" required>
                                </div>
                                <div class="form-group">
                                    <label for="company">${this.t('form_company')}</label>
                                    <input type="text" id="company" name="company">
                                </div>
                                <div class="form-group">
                                    <label for="subject">${this.t('form_subject')}</label>
                                    <select id="subject" name="subject" required>
                                        <option value="">${this.t('form_subject_select')}</option>
                                        <option value="infrastructure">${this.t('form_subject_infra')}</option>
                                        <option value="quote">${this.t('form_subject_quote')}</option>
                                        <option value="support">${this.t('form_subject_support')}</option>
                                        <option value="other">${this.t('form_subject_other')}</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="message">${this.t('form_message')}</label>
                                    <textarea id="message" name="message" rows="5" required></textarea>
                                </div>
                                <button type="submit" class="submit-btn">${this.t('form_submit')}</button>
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
