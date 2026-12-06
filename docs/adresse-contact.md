# Créer l'adresse contact@threadify.fr (gratuit, renvoyée vers votre Gmail) — guide pour débutant

Durée : 5 minutes. Les e-mails envoyés à **contact@threadify.fr** (adresse affichée sur le site) arriveront directement dans votre boîte Gmail.

1. Allez sur **ovhcloud.com** → **Espace client** (en haut à droite) → connectez-vous.
2. En haut, cliquez sur **« Web Cloud »**.
3. Dans le menu de gauche : **« E-mails »** (ou « Emails ») → cliquez sur **threadify.fr**.
   - Si OVHcloud propose d'**activer une offre e-mail gratuite** (souvent appelée « MX Plan » ou « Zimbra Starter », offerte avec le nom de domaine), acceptez : c'est gratuit et nécessaire pour les redirections.
4. Ouvrez l'onglet **« Redirection »** → bouton **« Ajouter une redirection »**.
5. Remplissez :
   - **De l'adresse** : `contact` (le `@threadify.fr` est déjà écrit à côté) ;
   - **Vers l'adresse** : votre adresse Gmail ;
   - **Choix** : **« Conserver une copie »** si demandé n'est pas utile — choisissez **« Ne pas conserver de copie »** (le plus simple).
6. Cliquez sur **« Suivant »** puis **« Valider »**.
7. ✅ Une ligne `contact@threadify.fr → votre Gmail` apparaît (parfois après quelques minutes).

## Vérifier
Depuis **une autre adresse** que votre Gmail (par exemple celle d'un proche, ou une adresse professionnelle), envoyez un e-mail à **contact@threadify.fr**. ✅ Il arrive dans votre Gmail en quelques minutes (regardez aussi « Spam » la première fois).

> ⚠️ Ne touchez pas aux autres réglages DNS : les lignes `MX` d'OVHcloud déjà présentes sont justement celles qui reçoivent les e-mails.
