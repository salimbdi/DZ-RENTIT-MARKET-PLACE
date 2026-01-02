# 🔧 Corriger l'erreur Google OAuth "origine_incompatible"

## ❌ Erreur actuelle
**Erreur 400 : origine_incompatible**

Cela signifie que l'URL de votre application n'est pas enregistrée dans Google Cloud Console.

## ✅ Solution étape par étape

### Étape 1 : Ouvrir Google Cloud Console
👉 **Allez sur** : https://console.cloud.google.com/apis/credentials

### Étape 2 : Trouver votre Client OAuth
1. Cherchez le **Client ID** : `651968309792-877v29lhlfgcbn4o17j016h76f99i1je`
2. **Cliquez dessus** pour l'éditer

### Étape 3 : Ajouter l'origine JavaScript autorisée
1. Faites défiler jusqu'à **"Authorized JavaScript origins"** (Origines JavaScript autorisées)
2. Cliquez sur **"+ ADD URI"** (Ajouter URI)
3. **Copiez-collez exactement** :
   ```
   http://localhost:5174
   ```
4. ⚠️ **IMPORTANT** :
   - Utilisez `http://` (pas `https://`)
   - Pas de slash à la fin (pas `http://localhost:5174/`)
   - Pas d'espaces avant ou après

### Étape 4 : Ajouter l'URI de redirection autorisée
1. Faites défiler jusqu'à **"Authorized redirect URIs"** (URI de redirection autorisées)
2. Cliquez sur **"+ ADD URI"**
3. **Copiez-collez exactement** :
   ```
   http://localhost:5174
   ```

### Étape 5 : Sauvegarder
1. **Cliquez sur "SAVE"** (Enregistrer) en bas de la page
2. ⏳ **Attendez 1-2 minutes** pour que les changements prennent effet

### Étape 6 : Tester
1. **Fermez complètement votre navigateur** (toutes les fenêtres)
2. **Rouvrez votre navigateur**
3. Allez sur : `http://localhost:5174`
4. Essayez de vous connecter avec Google

## 📋 URLs à copier-coller

### Authorized JavaScript origins (Origines JavaScript autorisées) :
```
http://localhost:5174
```

### Authorized redirect URIs (URI de redirection autorisées) :
```
http://localhost:5174
```

## ⚠️ Erreurs courantes à éviter

❌ **FAUX** : `https://localhost:5174` (ne pas utiliser https pour localhost)  
✅ **CORRECT** : `http://localhost:5174`

❌ **FAUX** : `http://localhost:5174/` (pas de slash à la fin)  
✅ **CORRECT** : `http://localhost:5174`

❌ **FAUX** : Oublier de cliquer sur SAVE  
✅ **CORRECT** : Toujours cliquer sur SAVE après avoir ajouté les URLs

❌ **FAUX** : Ajouter `http://localhost:5173` au lieu de `5174`  
✅ **CORRECT** : Votre app tourne sur le port **5174**, pas 5173!

## 🔍 Vérifier votre port

Pour vérifier sur quel port votre app tourne :

```bash
cd front
npm run dev
```

Regardez la ligne :
```
➜  Local:   http://localhost:5174/
```

C'est cette URL que vous devez ajouter!

## 🆘 Ça ne fonctionne toujours pas?

1. **Vérifiez que vous avez bien cliqué sur SAVE** dans Google Cloud Console
2. **Attendez 2-3 minutes** (parfois ça prend du temps)
3. **Fermez TOUTES les fenêtres du navigateur** et rouvrez
4. **Essayez en mode navigation privée/incognito**
5. **Vérifiez que vous avez ajouté le bon port** (5174, pas 5173)
6. **Vérifiez qu'il n'y a pas d'espaces** dans l'URL que vous avez ajoutée

## 📸 Aperçu de ce que vous devriez voir

Dans Google Cloud Console, après avoir ajouté, vous devriez voir :

```
Authorized JavaScript origins
┌─────────────────────────────┐
│ http://localhost:5174        │  ← Doit être là
└─────────────────────────────┘

Authorized redirect URIs
┌─────────────────────────────┐
│ http://localhost:5174        │  ← Doit être là
└─────────────────────────────┘
```

## ✅ Checklist

- [ ] J'ai ouvert Google Cloud Console
- [ ] J'ai trouvé mon Client OAuth
- [ ] J'ai ajouté `http://localhost:5174` dans "Authorized JavaScript origins"
- [ ] J'ai ajouté `http://localhost:5174` dans "Authorized redirect URIs"
- [ ] J'ai cliqué sur SAVE
- [ ] J'ai attendu 1-2 minutes
- [ ] J'ai fermé et rouvert mon navigateur
- [ ] J'ai essayé de me connecter avec Google

Une fois tout cela fait, l'erreur devrait disparaître! 🎉

