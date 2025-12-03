import React, { useState, useEffect } from 'react';
import { Plus, Trash2, DollarSign, TrendingUp, AlertCircle, Lock, Users, FileText } from 'lucide-react';

export default function AssociationCashApp() {
  const [estConnecte, setEstConnecte] = useState(false);
  const [emailSaisi, setEmailSaisi] = useState('');
  const [erreurConnexion, setErreurConnexion] = useState('');
  const [emailConnecte, setEmailConnecte] = useState('');
  const [afficherGestionAcces, setAfficherGestionAcces] = useState(false);
  
  const emailAdmin = 'anttonpomente@gmail.com';
  
  const [emailsAutorises, setEmailsAutorises] = useState([
    'anttonpomente@gmail.com',
    'tresorier@association.fr'
  ]);
  
  const [emailsAdmins, setEmailsAdmins] = useState([
    'anttonpomente@gmail.com'
  ]);
  
  const [nouvelEmail, setNouvelEmail] = useState('');
  const [erreurGestion, setErreurGestion] = useState('');
  
  const [pays, setPays] = useState([
    { id: 1, nom: 'Jean Dupont', province: 'Province Nord', cotisationCommu: 20, cotisationCorpo: 15, historiquePaiements: { '2024-12': { payeCommu: true, payeCorpo: true }, '2024-11': { payeCommu: true, payeCorpo: false } } },
    { id: 2, nom: 'Marie Martin', province: 'Province Sud', cotisationCommu: 20, cotisationCorpo: 15, historiquePaiements: { '2024-12': { payeCommu: false, payeCorpo: true }, '2024-11': { payeCommu: true, payeCorpo: true } } },
    { id: 3, nom: 'Pierre Durand', province: 'Province Est', cotisationCommu: 20, cotisationCorpo: 15, historiquePaiements: { '2024-12': { payeCommu: true, payeCorpo: false }, '2024-11': { payeCommu: false, payeCorpo: true } } }
  ]);
  
  const [caisseCommu, setCaisseCommu] = useState(250);
  const [caisseCorpo, setCaisseCorpo] = useState(180);
  const [dernierPrelevement, setDernierPrelevement] = useState(null);
  
  const [depensesReunionCommu, setDepensesReunionCommu] = useState([
    { id: 1, description: 'Loyer local', montant: 150 },
    { id: 2, description: 'Électricité', montant: 50 }
  ]);
  
  const [sortiesCorpo, setSortiesCorpo] = useState([
    { id: 1, description: 'Sortie bowling', montant: 120, date: '2024-11-15', statut: 'réglée' },
    { id: 2, description: 'Repas de Noël', montant: 200, date: '2024-12-20', statut: 'prévue' }
  ]);
  
  const [entreesCorpo, setEntreesCorpo] = useState([
    { id: 1, description: 'Don externe', montant: 150, date: '2024-11-20' },
    { id: 2, description: 'Vente de gâteaux', montant: 80, date: '2024-12-01' }
  ]);
  
  const [showAddPays, setShowAddPays] = useState(false);
  const [showAddDepense, setShowAddDepense] = useState(false);
  const [showAddSortie, setShowAddSortie] = useState(false);
  const [showAddEntree, setShowAddEntree] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [showConfirmResetCorpo, setShowConfirmResetCorpo] = useState(false);
  const [moisActuel, setMoisActuel] = useState(new Date().toISOString().slice(0, 7));
  
  const [newPays, setNewPays] = useState({ nom: '', province: '', cotisationCommu: '20', cotisationCorpo: '15' });
  const [newDepense, setNewDepense] = useState({ description: '', montant: '' });
  const [newSortie, setNewSortie] = useState({ description: '', montant: '', date: '' });
  const [newEntree, setNewEntree] = useState({ description: '', montant: '', date: '' });
  const [historique, setHistorique] = useState([]);
  const [chargementDonnees, setChargementDonnees] = useState(true);

  // Charger les données depuis localStorage au démarrage
  useEffect(() => {
    if (estConnecte) {
      try {
        const emailsStored = localStorage.getItem('emails_autorises');
        if (emailsStored) setEmailsAutorises(JSON.parse(emailsStored));

        const adminsStored = localStorage.getItem('emails_admins');
        if (adminsStored) setEmailsAdmins(JSON.parse(adminsStored));

        const paysStored = localStorage.getItem('pays');
        if (paysStored) setPays(JSON.parse(paysStored));

        const caisseCommuStored = localStorage.getItem('caisse_commu');
        if (caisseCommuStored) setCaisseCommu(JSON.parse(caisseCommuStored));

        const caisseCorpoStored = localStorage.getItem('caisse_corpo');
        if (caisseCorpoStored) setCaisseCorpo(JSON.parse(caisseCorpoStored));

        const depensesStored = localStorage.getItem('depenses_reunion');
        if (depensesStored) setDepensesReunionCommu(JSON.parse(depensesStored));

        const sortiesStored = localStorage.getItem('sorties_corpo');
        if (sortiesStored) setSortiesCorpo(JSON.parse(sortiesStored));

        const entreesStored = localStorage.getItem('entrees_corpo');
        if (entreesStored) setEntreesCorpo(JSON.parse(entreesStored));

        const historiqueStored = localStorage.getItem('historique');
        if (historiqueStored) setHistorique(JSON.parse(historiqueStored));

        const moisStored = localStorage.getItem('mois_actuel');
        if (moisStored) setMoisActuel(moisStored);

        setChargementDonnees(false);
      } catch (error) {
        console.error('Erreur chargement:', error);
        setChargementDonnees(false);
      }
    }
  }, [estConnecte]);

  // Sauvegarder automatiquement dans localStorage
  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('emails_autorises', JSON.stringify(emailsAutorises));
    }
  }, [emailsAutorises, estConnecte, chargementDonnees]);

  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('emails_admins', JSON.stringify(emailsAdmins));
    }
  }, [emailsAdmins, estConnecte, chargementDonnees]);

  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('pays', JSON.stringify(pays));
    }
  }, [pays, estConnecte, chargementDonnees]);

  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('caisse_commu', JSON.stringify(caisseCommu));
    }
  }, [caisseCommu, estConnecte, chargementDonnees]);

  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('caisse_corpo', JSON.stringify(caisseCorpo));
    }
  }, [caisseCorpo, estConnecte, chargementDonnees]);

  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('depenses_reunion', JSON.stringify(depensesReunionCommu));
    }
  }, [depensesReunionCommu, estConnecte, chargementDonnees]);

  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('sorties_corpo', JSON.stringify(sortiesCorpo));
    }
  }, [sortiesCorpo, estConnecte, chargementDonnees]);

  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('entrees_corpo', JSON.stringify(entreesCorpo));
    }
  }, [entreesCorpo, estConnecte, chargementDonnees]);

  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('historique', JSON.stringify(historique));
    }
  }, [historique, estConnecte, chargementDonnees]);

  useEffect(() => {
    if (estConnecte && !chargementDonnees) {
      localStorage.setItem('mois_actuel', moisActuel);
    }
  }, [moisActuel, estConnecte, chargementDonnees]);

  const totalImpayesCommu = pays.filter(p => {
    const paiements = p.historiquePaiements[moisActuel];
    return paiements && !paiements.payeCommu;
  }).reduce((sum, p) => sum + Number(p.cotisationCommu), 0);
  
  const totalImpayesCorpo = pays.filter(p => {
    const paiements = p.historiquePaiements[moisActuel];
    return paiements && !paiements.payeCorpo;
  }).reduce((sum, p) => sum + Number(p.cotisationCorpo), 0);
  const totalDepensesReunion = depensesReunionCommu.reduce((sum, d) => sum + Number(d.montant), 0);
  const totalSortiesPrevues = sortiesCorpo.filter(s => s.statut === 'prévue').reduce((sum, s) => sum + Number(s.montant), 0);
  const totalEntreesCorpo = entreesCorpo.reduce((sum, e) => sum + Number(e.montant), 0);

  const trouverPremierJeudi = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    for (let day = 1; day <= 7; day++) {
      const testDate = new Date(year, month, day);
      if (testDate.getDay() === 4) return testDate;
    }
    return null;
  };

  useEffect(() => {
    const verifierPrelevement = () => {
      const maintenant = new Date();
      const premierJeudi = trouverPremierJeudi(maintenant);
      if (!premierJeudi) return;

      const estPremierJeudi = maintenant.getDate() === premierJeudi.getDate() &&
                              maintenant.getMonth() === premierJeudi.getMonth() &&
                              maintenant.getFullYear() === premierJeudi.getFullYear();
      
      const heureActuelle = maintenant.getHours() * 60 + maintenant.getMinutes();
      const apres23h59 = heureActuelle >= 23 * 60 + 59;
      const dateKey = `${premierJeudi.getFullYear()}-${premierJeudi.getMonth()}`;
      
      if (estPremierJeudi && apres23h59 && dernierPrelevement !== dateKey) {
        setCaisseCommu(prev => prev - totalDepensesReunion);
        
        const nouveauMois = maintenant.toISOString().slice(0, 7);
        setPays(prevPays => prevPays.map(p => ({
          ...p,
          historiquePaiements: {
            ...p.historiquePaiements,
            [nouveauMois]: { payeCommu: false, payeCorpo: false }
          }
        })));
        
        setDernierPrelevement(dateKey);
        
        setHistorique(prev => [...prev, {
          id: Date.now(),
          date: new Date().toLocaleString('fr-FR'),
          action: '⏰ Prélèvement automatique',
          details: `Caisse Commu: -${totalDepensesReunion}€ + Réinitialisation paiements`,
          email: 'Système'
        }]);
      }
    };

    verifierPrelevement();
    const interval = setInterval(verifierPrelevement, 60000);
    return () => clearInterval(interval);
  }, [totalDepensesReunion, dernierPrelevement]);

  const seConnecter = () => {
    const emailNormalise = emailSaisi.toLowerCase().trim();
    if (emailsAutorises.includes(emailNormalise)) {
      setEstConnecte(true);
      setEmailConnecte(emailNormalise);
      setErreurConnexion('');
      setEmailSaisi('');
    } else {
      setErreurConnexion('Adresse email non autorisée');
    }
  };

  const seDeconnecter = () => {
    setEstConnecte(false);
    setEmailConnecte('');
    setAfficherGestionAcces(false);
  };

  const ajouterEmail = () => {
    const emailNormalise = nouvelEmail.toLowerCase().trim();
    if (!emailNormalise) {
      setErreurGestion('Veuillez entrer une adresse email');
      return;
    }
    if (emailsAutorises.includes(emailNormalise)) {
      setErreurGestion('Cet email est déjà autorisé');
      return;
    }
    setEmailsAutorises([...emailsAutorises, emailNormalise]);
    setNouvelEmail('');
    setErreurGestion('');
  };

  const supprimerEmail = (email) => {
    if (email === emailAdmin) return;
    setEmailsAutorises(emailsAutorises.filter(e => e !== email));
    setEmailsAdmins(emailsAdmins.filter(e => e !== email));
  };

  const toggleAdmin = (email) => {
    if (email === emailAdmin) return;
    
    if (emailsAdmins.includes(email)) {
      setEmailsAdmins(emailsAdmins.filter(e => e !== email));
      setHistorique([...historique, {
        id: Date.now(),
        date: new Date().toLocaleString('fr-FR'),
        action: 'Droits admin retirés',
        details: `Email: ${email}`,
        email: emailConnecte
      }]);
    } else {
      setEmailsAdmins([...emailsAdmins, email]);
      setHistorique([...historique, {
        id: Date.now(),
        date: new Date().toLocaleString('fr-FR'),
        action: 'Droits admin ajoutés',
        details: `Email: ${email}`,
        email: emailConnecte
      }]);
    }
  };

  const changerMois = (direction) => {
    const date = new Date(moisActuel + '-01');
    if (direction === 'prev') {
      date.setMonth(date.getMonth() - 1);
    } else {
      date.setMonth(date.getMonth() + 1);
    }
    setMoisActuel(date.toISOString().slice(0, 7));
  };

  const getMoisLibelle = (moisStr) => {
    const date = new Date(moisStr + '-01');
    return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  };

  const ajouterPays = () => {
    if (newPays.nom) {
      const nouveauPays = {
        id: Date.now(),
        nom: newPays.nom,
        province: newPays.province,
        cotisationCommu: Number(newPays.cotisationCommu),
        cotisationCorpo: Number(newPays.cotisationCorpo),
        historiquePaiements: {}
      };
      setPays([...pays, nouveauPays]);
      setHistorique([...historique, {
        id: Date.now(),
        date: new Date().toLocaleString('fr-FR'),
        action: 'Ajout pays',
        details: `${newPays.nom} (${newPays.province})`,
        email: emailConnecte
      }]);
      setNewPays({ nom: '', province: '', cotisationCommu: '20', cotisationCorpo: '15' });
      setShowAddPays(false);
    }
  };

  const togglePaiement = (id, type) => {
    setPays(pays.map(p => {
      if (p.id === id) {
        const historique = p.historiquePaiements[moisActuel] || { payeCommu: false, payeCorpo: false };
        const montant = type === 'commu' ? p.cotisationCommu : p.cotisationCorpo;
        const ancienStatut = type === 'commu' ? historique.payeCommu : historique.payeCorpo;
        const nouveauStatut = !ancienStatut;
        
        setHistorique(prev => [...prev, {
          id: Date.now(),
          date: new Date().toLocaleString('fr-FR'),
          action: nouveauStatut ? 'Paiement marqué' : 'Paiement annulé',
          details: `${p.nom} - ${type === 'commu' ? 'Commu' : 'Corpo'}: ${montant}€ (${getMoisLibelle(moisActuel)})`,
          email: emailConnecte
        }]);
        
        if (type === 'commu') {
          if (moisActuel === new Date().toISOString().slice(0, 7)) {
            setCaisseCommu(prev => ancienStatut ? prev - montant : prev + montant);
          }
          return { 
            ...p, 
            historiquePaiements: {
              ...p.historiquePaiements,
              [moisActuel]: { ...historique, payeCommu: nouveauStatut }
            }
          };
        } else {
          if (moisActuel === new Date().toISOString().slice(0, 7)) {
            setCaisseCorpo(prev => ancienStatut ? prev - montant : prev + montant);
          }
          return { 
            ...p, 
            historiquePaiements: {
              ...p.historiquePaiements,
              [moisActuel]: { ...historique, payeCorpo: nouveauStatut }
            }
          };
        }
      }
      return p;
    }));
  };

  const supprimerPays = (id) => {
    const paysASupprimer = pays.find(p => p.id === id);
    if (paysASupprimer) {
      setHistorique([...historique, {
        id: Date.now(),
        date: new Date().toLocaleString('fr-FR'),
        action: 'Suppression pays',
        details: `${paysASupprimer.nom}`,
        email: emailConnecte
      }]);
    }
    setPays(pays.filter(p => p.id !== id));
  };

  const ajouterDepenseReunion = () => {
    if (newDepense.description && newDepense.montant) {
      setDepensesReunionCommu([...depensesReunionCommu, {
        id: Date.now(),
        description: newDepense.description,
        montant: Number(newDepense.montant)
      }]);
      setHistorique([...historique, {
        id: Date.now(),
        date: new Date().toLocaleString('fr-FR'),
        action: 'Ajout dépense réunion',
        details: `${newDepense.description}: ${newDepense.montant}€`,
        email: emailConnecte
      }]);
      setNewDepense({ description: '', montant: '' });
      setShowAddDepense(false);
    }
  };

  const ajouterSortie = () => {
    if (newSortie.description && newSortie.montant) {
      setSortiesCorpo([...sortiesCorpo, {
        id: Date.now(),
        description: newSortie.description,
        montant: Number(newSortie.montant),
        date: newSortie.date || new Date().toISOString().split('T')[0],
        statut: 'prévue'
      }]);
      setHistorique([...historique, {
        id: Date.now(),
        date: new Date().toLocaleString('fr-FR'),
        action: 'Ajout sortie Corpo',
        details: `${newSortie.description}: ${newSortie.montant}€`,
        email: emailConnecte
      }]);
      setNewSortie({ description: '', montant: '', date: '' });
      setShowAddSortie(false);
    }
  };

  const ajouterEntree = () => {
    if (newEntree.description && newEntree.montant) {
      const montant = Number(newEntree.montant);
      setEntreesCorpo([...entreesCorpo, {
        id: Date.now(),
        description: newEntree.description,
        montant: montant,
        date: newEntree.date || new Date().toISOString().split('T')[0]
      }]);
      setCaisseCorpo(prev => prev + montant);
      setHistorique([...historique, {
        id: Date.now(),
        date: new Date().toLocaleString('fr-FR'),
        action: 'Ajout entrée Corpo',
        details: `${newEntree.description}: +${montant}€`,
        email: emailConnecte
      }]);
      setNewEntree({ description: '', montant: '', date: '' });
      setShowAddEntree(false);
    }
  };

  const toggleStatutSortie = (id) => {
    setSortiesCorpo(sortiesCorpo.map(s => {
      if (s.id === id) {
        const nouveauStatut = s.statut === 'prévue' ? 'réglée' : 'prévue';
        setHistorique([...historique, {
          id: Date.now(),
          date: new Date().toLocaleString('fr-FR'),
          action: `Sortie ${nouveauStatut}`,
          details: `${s.description}: ${s.montant}€`,
          email: emailConnecte
        }]);
        if (nouveauStatut === 'réglée') {
          setCaisseCorpo(prev => prev - s.montant);
        } else {
          setCaisseCorpo(prev => prev + s.montant);
        }
        return { ...s, statut: nouveauStatut };
      }
      return s;
    }));
  };

  const genererPDF = () => {
    const dateActuelle = new Date().toLocaleDateString('fr-FR');
    const heureActuelle = new Date().toLocaleTimeString('fr-FR');
    
    let contenuPDF = `RAPPORT COMPLET - CAISSE DE CORPO
Date: ${dateActuelle} ${heureActuelle}
Généré par: ${emailConnecte}

═══════════════════════════════════════════

HISTORIQUE DES ACTIONS
`;

    if (historique.length === 0) {
      contenuPDF += `Aucune action enregistrée.\n\n`;
    } else {
      const historiqueTrié = [...historique].sort((a, b) => b.id - a.id);
      historiqueTrié.forEach((h, index) => {
        contenuPDF += `\n${index + 1}. ${h.date}
   Action: ${h.action}
   Détails: ${h.details}
   Par: ${h.email}
   ──────────────────────────────
`;
      });
    }

    contenuPDF += `\n═══════════════════════════════════════════

RÉSUMÉ DES CAISSES
Caisse Commu: ${caisseCommu.toFixed(2)} €
Caisse Corpo: ${caisseCorpo.toFixed(2)} €
Impayés Commu: ${totalImpayesCommu.toFixed(2)} €
Impayés Corpo: ${totalImpayesCorpo.toFixed(2)} €

PAYS (${pays.length})
`;
    pays.forEach((p, i) => {
      const paiements = p.historiquePaiements[moisActuel] || { payeCommu: false, payeCorpo: false };
      contenuPDF += `${i+1}. ${p.nom} - ${p.province}
   Commu: ${p.cotisationCommu}€ ${paiements.payeCommu ? '✓' : '✗'} | Corpo: ${p.cotisationCorpo}€ ${paiements.payeCorpo ? '✓' : '✗'}\n`;
    });

    const blob = new Blob([contenuPDF], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rapport-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  if (!estConnecte) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="text-purple-600" size={40} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Caisse de Corpo</h1>
            <p className="text-gray-600">Accès réservé aux membres autorisés</p>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Adresse email</label>
              <input
                type="text"
                value={emailSaisi}
                onChange={(e) => setEmailSaisi(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && seConnecter()}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 outline-none"
                placeholder="votre.email@exemple.com"
              />
              {erreurConnexion && <p className="text-red-600 text-sm mt-2">{erreurConnexion}</p>}
            </div>
            <button onClick={seConnecter} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg">
              Se connecter
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Caisse de Corpo</h1>
              {emailsAdmins.includes(emailConnecte) && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Administrateur</span>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              {emailsAdmins.includes(emailConnecte) && (
                <button 
                  onClick={() => setAfficherGestionAcces(!afficherGestionAcces)} 
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  <Users size={18} />
                  <span>Accès</span>
                </button>
              )}
              <button 
                onClick={genererPDF} 
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <FileText size={18} />
                <span>Rapport</span>
              </button>
              <button 
                onClick={seDeconnecter} 
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
              >
                <Lock size={18} />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        </header>

        {afficherGestionAcces && emailsAdmins.includes(emailConnecte) && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="text-gray-700" size={24} />
              Gestion des Accès
            </h2>
            
            <div className="mb-6">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={nouvelEmail}
                  onChange={(e) => setNouvelEmail(e.target.value)}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg outline-none"
                  placeholder="nouvelle.adresse@email.com"
                />
                <button onClick={ajouterEmail} className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center gap-2">
                  <Plus size={20} />
                  Ajouter
                </button>
              </div>
              {erreurGestion && <p className="text-red-600 text-sm mt-2">{erreurGestion}</p>}
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold mb-3">Emails autorisés ({emailsAutorises.length}) :</h3>
              {emailsAutorises.map((email, i) => {
                const estAdminPrincipal = email === emailAdmin;
                const estAdmin = emailsAdmins.includes(email);
                
                return (
                  <div key={i} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <span className="font-medium">{email}</span>
                      {estAdminPrincipal ? (
                        <span className="text-xs bg-purple-500 text-white px-3 py-1 rounded-full font-semibold">👑 Admin Principal</span>
                      ) : estAdmin ? (
                        <span className="text-xs bg-indigo-500 text-white px-3 py-1 rounded-full font-semibold">👑 Admin</span>
                      ) : (
                        <span className="text-xs bg-gray-300 text-gray-700 px-3 py-1 rounded-full">Utilisateur</span>
                      )}
                    </div>
                    <div className="flex gap-3 items-center">
                      {!estAdminPrincipal && (
                        <>
                          <button
                            type="button"
                            onClick={() => toggleAdmin(email)}
                            className={`px-4 py-2 rounded-lg font-semibold text-sm ${
                              estAdmin
                                ? 'bg-orange-500 text-white hover:bg-orange-600'
                                : 'bg-indigo-500 text-white hover:bg-indigo-600'
                            }`}
                          >
                            {estAdmin ? '⬇ Rétrograder' : '⬆ Promouvoir Admin'}
                          </button>
                          <button
                            type="button"
                            onClick={() => supprimerEmail(email)}
                            className="text-red-600 hover:text-red-800 p-2"
                          >
                            <Trash2 size={20} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {emailsAdmins.includes(emailConnecte) && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <DollarSign className="text-blue-600" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-blue-900">Zone Administrateur - Corpo</h3>
                  <p className="text-xs text-blue-700 mt-0.5">Remise à zéro : {caisseCorpo.toFixed(2)} €</p>
                </div>
              </div>
              {!showConfirmResetCorpo ? (
                <button 
                  onClick={() => setShowConfirmResetCorpo(true)}
                  className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors w-full sm:w-auto"
                >
                  Remettre à zéro
                </button>
              ) : (
                <div className="flex gap-2 w-full sm:w-auto">
                  <button 
                    onClick={() => {
                      const ancien = caisseCorpo;
                      setCaisseCorpo(0);
                      setHistorique([...historique, {
                        id: Date.now(),
                        date: new Date().toLocaleString('fr-FR'),
                        action: '🔵 REMISE À ZÉRO Caisse Corpo',
                        details: `Ancien: ${ancien.toFixed(2)}€ → 0€`,
                        email: emailConnecte
                      }]);
                      setShowConfirmResetCorpo(false);
                      alert('✅ Caisse Corpo remise à zéro !');
                    }}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg"
                  >
                    Confirmer
                  </button>
                  <button 
                    onClick={() => setShowConfirmResetCorpo(false)}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg"
                  >
                    Annuler
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <DollarSign className="text-blue-600" size={24} />
              </div>
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Commu</span>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-900">{caisseCommu.toFixed(2)} €</p>
              <p className="text-xs text-gray-500">À payer: {totalDepensesReunion} €</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-emerald-50 rounded-lg">
                <TrendingUp className="text-emerald-600" size={24} />
              </div>
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Corpo</span>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-900">{caisseCorpo.toFixed(2)} €</p>
              <p className="text-xs text-gray-500">Sorties: {totalSortiesPrevues} €</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-amber-50 rounded-lg">
                <AlertCircle className="text-amber-600" size={24} />
              </div>
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Impayés</span>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-900">{totalImpayesCommu.toFixed(2)} €</p>
              <p className="text-xs text-gray-500">Commu • {pays.filter(p => {
                const paiements = p.historiquePaiements[moisActuel];
                return paiements && !paiements.payeCommu;
              }).length} pays</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-rose-50 rounded-lg">
                <AlertCircle className="text-rose-600" size={24} />
              </div>
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Impayés</span>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-900">{totalImpayesCorpo.toFixed(2)} €</p>
              <p className="text-xs text-gray-500">Corpo • {pays.filter(p => {
                const paiements = p.historiquePaiements[moisActuel];
                return paiements && !paiements.payeCorpo;
              }).length} pays</p>
            </div>
          </div>
        </div>

        {emailsAdmins.includes(emailConnecte) && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertCircle className="text-red-600" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-red-900">Zone Administrateur</h3>
                  <p className="text-xs text-red-700 mt-0.5">Remise à zéro : {caisseCommu.toFixed(2)} €</p>
                </div>
              </div>
              {!showConfirmReset ? (
                <button 
                  onClick={() => setShowConfirmReset(true)}
                  className="inline-flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors w-full sm:w-auto"
                >
                  Remettre à zéro
                </button>
              ) : (
                <div className="flex gap-2 w-full sm:w-auto">
                  <button 
                    onClick={() => {
                      const ancien = caisseCommu;
                      setCaisseCommu(0);
                      setHistorique([...historique, {
                        id: Date.now(),
                        date: new Date().toLocaleString('fr-FR'),
                        action: '🔴 REMISE À ZÉRO Caisse Commu',
                        details: `Ancien: ${ancien.toFixed(2)}€ → 0€`,
                        email: emailConnecte
                      }]);
                      setShowConfirmReset(false);
                      alert('✅ Caisse Commu remise à zéro !');
                    }}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg"
                  >
                    Confirmer
                  </button>
                  <button 
                    onClick={() => setShowConfirmReset(false)}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg"
                  >
                    Annuler
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6 border border-gray-200">
          <div className="flex flex-col gap-4 mb-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-900">Pays</h2>
              <button 
                onClick={() => setShowAddPays(!showAddPays)} 
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <Plus size={18} />
                Ajouter
              </button>
            </div>
            
            <div className="flex items-center justify-between gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <button 
                onClick={() => changerMois('prev')} 
                className="inline-flex items-center justify-center px-3 py-2 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg border border-gray-200 transition-colors"
              >
                <span className="hidden sm:inline">← Précédent</span>
                <span className="sm:hidden">←</span>
              </button>
              <span className="text-sm font-semibold text-gray-900 capitalize px-2">{getMoisLibelle(moisActuel)}</span>
              <button 
                onClick={() => changerMois('next')} 
                className="inline-flex items-center justify-center px-3 py-2 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg border border-gray-200 transition-colors"
              >
                <span className="hidden sm:inline">Suivant →</span>
                <span className="sm:hidden">→</span>
              </button>
            </div>
          </div>

          {showAddPays && (
            <div className="mb-6 p-4 bg-purple-50 rounded-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <input type="text" placeholder="Nom" value={newPays.nom} onChange={(e) => setNewPays({ ...newPays, nom: e.target.value })} className="px-4 py-2 border rounded-lg outline-none" />
                <input type="text" placeholder="Province" value={newPays.province} onChange={(e) => setNewPays({ ...newPays, province: e.target.value })} className="px-4 py-2 border rounded-lg outline-none" />
                <input type="number" placeholder="Commu" value={newPays.cotisationCommu} onChange={(e) => setNewPays({ ...newPays, cotisationCommu: e.target.value })} className="px-4 py-2 border rounded-lg outline-none" />
                <input type="number" placeholder="Corpo" value={newPays.cotisationCorpo} onChange={(e) => setNewPays({ ...newPays, cotisationCorpo: e.target.value })} className="px-4 py-2 border rounded-lg outline-none" />
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <button onClick={ajouterPays} className="bg-green-600 text-white px-4 py-2 rounded-lg flex-1 sm:flex-none">Enregistrer</button>
                <button onClick={() => setShowAddPays(false)} className="bg-gray-400 text-white px-4 py-2 rounded-lg flex-1 sm:flex-none">Annuler</button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="inline-block min-w-full align-middle">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-700">Nom</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-700">Province</th>
                    <th className="text-center py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-700">Commu</th>
                    <th className="text-center py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-700 hidden lg:table-cell">Statut Commu</th>
                    <th className="text-center py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-700">Corpo</th>
                    <th className="text-center py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-700 hidden lg:table-cell">Statut Corpo</th>
                    <th className="text-center py-3 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pays.map(p => {
                    const paiements = p.historiquePaiements[moisActuel] || { payeCommu: false, payeCorpo: false };
                    return (
                      <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-2 sm:px-4 font-medium text-xs sm:text-base text-gray-900">{p.nom}</td>
                        <td className="py-3 px-2 sm:px-4 text-xs sm:text-base text-gray-600">{p.province}</td>
                        <td className="py-3 px-2 sm:px-4 text-center">
                          <div className="text-xs sm:text-base text-gray-900">{p.cotisationCommu} €</div>
                          <button onClick={() => togglePaiement(p.id, 'commu')} className={`lg:hidden mt-1 px-2 py-1 rounded-full text-xs font-medium ${paiements.payeCommu ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {paiements.payeCommu ? '✓' : '✗'}
                          </button>
                        </td>
                        <td className="py-3 px-2 sm:px-4 text-center hidden lg:table-cell">
                          <button onClick={() => togglePaiement(p.id, 'commu')} className={`px-3 py-1 rounded-full text-sm font-medium ${paiements.payeCommu ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {paiements.payeCommu ? '✓ Payé' : '✗ Impayé'}
                          </button>
                        </td>
                        <td className="py-3 px-2 sm:px-4 text-center">
                          <div className="text-xs sm:text-base text-gray-900">{p.cotisationCorpo} €</div>
                          <button onClick={() => togglePaiement(p.id, 'corpo')} className={`lg:hidden mt-1 px-2 py-1 rounded-full text-xs font-medium ${paiements.payeCorpo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {paiements.payeCorpo ? '✓' : '✗'}
                          </button>
                        </td>
                        <td className="py-3 px-2 sm:px-4 text-center hidden lg:table-cell">
                          <button onClick={() => togglePaiement(p.id, 'corpo')} className={`px-3 py-1 rounded-full text-sm font-medium ${paiements.payeCorpo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {paiements.payeCorpo ? '✓ Payé' : '✗ Impayé'}
                          </button>
                        </td>
                        <td className="py-3 px-2 sm:px-4 text-center">
                          <button onClick={() => supprimerPays(p.id)} className="text-red-600 hover:text-red-700"><Trash2 size={16} className="sm:w-5 sm:h-5" /></button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-xl font-bold">À payer à la réunion</h2>
                <p className="text-xs text-gray-500 mt-1">🗓️ Prélèvement auto + réinit : 1er jeudi 23h59</p>
              </div>
              <button onClick={() => setShowAddDepense(!showAddDepense)} className="bg-blue-600 text-white px-3 py-2 rounded-lg"><Plus size={18} /></button>
            </div>
            {showAddDepense && (
              <div className="mb-4 p-3 bg-blue-50 rounded">
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <input type="text" placeholder="Description" value={newDepense.description} onChange={(e) => setNewDepense({ ...newDepense, description: e.target.value })} className="px-3 py-2 border rounded" />
                  <input type="number" placeholder="Montant" value={newDepense.montant} onChange={(e) => setNewDepense({ ...newDepense, montant: e.target.value })} className="px-3 py-2 border rounded" />
                </div>
                <button onClick={ajouterDepenseReunion} className="bg-green-600 text-white px-3 py-1 rounded mr-2">Ajouter</button>
                <button onClick={() => setShowAddDepense(false)} className="bg-gray-400 text-white px-3 py-1 rounded">Annuler</button>
              </div>
            )}
            <div className="space-y-2">
              {depensesReunionCommu.map(d => (
                <div key={d.id} className="flex justify-between p-2 bg-gray-50 rounded">
                  <span>{d.description}</span>
                  <div className="flex gap-2 items-center">
                    <span className="font-bold text-blue-600">{d.montant} €</span>
                    <button onClick={() => setDepensesReunionCommu(depensesReunionCommu.filter(dep => dep.id !== d.id))} className="text-red-600"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
              <div className="pt-3 border-t-2 flex justify-between font-bold">
                <span>Total</span>
                <span className="text-blue-600">{totalDepensesReunion} €</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Sorties Corpo</h2>
              <button onClick={() => setShowAddSortie(!showAddSortie)} className="bg-green-600 text-white px-3 py-2 rounded-lg"><Plus size={18} /></button>
            </div>
            {showAddSortie && (
              <div className="mb-4 p-3 bg-green-50 rounded">
                <input type="text" placeholder="Description" value={newSortie.description} onChange={(e) => setNewSortie({ ...newSortie, description: e.target.value })} className="w-full px-3 py-2 border rounded mb-2" />
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <input type="number" placeholder="Montant" value={newSortie.montant} onChange={(e) => setNewSortie({ ...newSortie, montant: e.target.value })} className="px-3 py-2 border rounded" />
                  <input type="date" value={newSortie.date} onChange={(e) => setNewSortie({ ...newSortie, date: e.target.value })} className="px-3 py-2 border rounded" />
                </div>
                <button onClick={ajouterSortie} className="bg-green-600 text-white px-3 py-1 rounded mr-2">Ajouter</button>
                <button onClick={() => setShowAddSortie(false)} className="bg-gray-400 text-white px-3 py-1 rounded">Annuler</button>
              </div>
            )}
            <div className="space-y-2">
              {sortiesCorpo.map(s => (
                <div key={s.id} className="p-2 bg-gray-50 rounded">
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{s.description}</span>
                    <button onClick={() => setSortiesCorpo(sortiesCorpo.filter(so => so.id !== s.id))} className="text-red-600"><Trash2 size={16} /></button>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">{s.date}</span>
                    <span className="font-bold">{s.montant} €</span>
                    <button onClick={() => toggleStatutSortie(s.id)} className={`px-2 py-1 rounded text-xs ${s.statut === 'réglée' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                      {s.statut === 'réglée' ? '✓ Réglée' : '⏳ Prévue'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Entrées Corpo</h2>
            <button onClick={() => setShowAddEntree(!showAddEntree)} className="bg-emerald-600 text-white px-3 py-2 rounded-lg"><Plus size={18} /></button>
          </div>
          {showAddEntree && (
            <div className="mb-4 p-3 bg-emerald-50 rounded">
              <input type="text" placeholder="Description" value={newEntree.description} onChange={(e) => setNewEntree({ ...newEntree, description: e.target.value })} className="w-full px-3 py-2 border rounded mb-2" />
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input type="number" placeholder="Montant" value={newEntree.montant} onChange={(e) => setNewEntree({ ...newEntree, montant: e.target.value })} className="px-3 py-2 border rounded" />
                <input type="date" value={newEntree.date} onChange={(e) => setNewEntree({ ...newEntree, date: e.target.value })} className="px-3 py-2 border rounded" />
              </div>
              <button onClick={ajouterEntree} className="bg-emerald-600 text-white px-3 py-1 rounded mr-2">Ajouter</button>
              <button onClick={() => setShowAddEntree(false)} className="bg-gray-400 text-white px-3 py-1 rounded">Annuler</button>
            </div>
          )}
          <div className="space-y-2">
            {entreesCorpo.map(e => (
              <div key={e.id} className="flex justify-between p-2 bg-gray-50 rounded">
                <div>
                  <span className="font-medium">{e.description}</span>
                  <span className="text-sm text-gray-500 ml-2">{e.date}</span>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-bold text-emerald-600">+ {e.montant} €</span>
                  <button onClick={() => {
                    setCaisseCorpo(prev => prev - e.montant);
                    setEntreesCorpo(entreesCorpo.filter(ent => ent.id !== e.id));
                  }} className="text-red-600"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
            <div className="pt-3 border-t-2 flex justify-between font-bold">
              <span>Total entrées</span>
              <span className="text-emerald-600">+ {totalEntreesCorpo} €</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}