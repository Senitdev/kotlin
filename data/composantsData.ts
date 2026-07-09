export interface ComponentItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
   githubUrl: string; //
  kotlinCode: string;
 
}

export const componentsData: Record<string, ComponentItem> = {
  button: {
    id: "button",
    name: "Button (Bouton)",
    description: "Un bouton Kotlin Jetpack Compose personnalisable.",
    imageUrl: "/images/button/boutton.png", // À placer dans le dossier public/images/
     githubUrl: "", //
    kotlinCode: `
       GenericButton(
                text = "Success",
                style = ButtonStyleMode.SUCCESS, // PRIMARY, SECONDARY, SUCCESS etc
                onClick = {}
            )
    
    
    `
  },
  badge: {
    id: "badge",
    name: "Badge",
    description: "Un composant Badge ou card pour afficher des notifications ou des tags.",
    imageUrl: "/images/card/card3.png",
    githubUrl: "",
    kotlinCode: `
          // Exemple d'utilisation du composant Badge sans image
              GenericProductCard(
                title = "Card Title",
                description = "A card component has a figure, a body part, and inside body there are title and actions parts",
                onActionClick = { println("Achat validé") }
            )
          // Exemple d'utilisation du composant Badge avec image
           GenericProductCard(
                title = "Card Title",
                description = "A card component has a figure, a body part, and inside body there are title and actions parts",
                imageUrl = "https://lesmarmites.com/wp-content/uploads/2025/08/senegal3.jpg",
                imageBgColor = Color.Transparent, // Plus de fond vert
                imageBlock = { url ->
                    coil3.compose.AsyncImage(
                        model = url,
                        contentDescription = null,
                        //modifier = Modifier.height(15.dp),
                        contentScale = androidx.compose.ui.layout.ContentScale.Crop // Découpe proprement pour remplir la zone dédiée
                    )
                },
                actionButtonText = "Buy Now",
                onActionClick = { /* Action */ }
            )
     
    `
  },
  formulaire: {
    id: "formulaire",
    name: "Formulaire",
    description: "Champs de texte et validation de formulaire.",
    imageUrl: "/images/formulaire/formulaire.png",
    githubUrl: "",
    kotlinCode: `
    //definition du formulaire avec les champs et leurs propriétés (label, type, validation, etc.)
    val configForm=listOf(
        FormField(key = "designation", label = "Designation", isRequired = true, gridSpan = 2),
        FormField(key = "prix", label = "Prix", type = FieldType.NUMBER, isRequired = true, gridSpan = 2),
        FormField(key = "stock", label = "Stock", type = FieldType.NUMBER, isRequired = true, gridSpan = 2)
        )
        //appel du composant pour dessiner le formulaire
        //1-cas formulaire simple
               GenericFormComponent(
                        title = "Fiche de produit",
                        fields =configForm,
                        onCancel = {},
                        onValidate = {mapResultat ->
                        var designation=mapResultat["designation"] // 
                        println(designation)
                        isOpenForm=false
                        //  mapResultat contient toutes les valeurs prêtes à être enregistrées !
                         }
                        )
         //2-Si on veut afficher un formulaire sous forme de POPUP
         GenericPopupForm(
        isOpen = isOpenForm,
        title = "Fiche Produit",
        fields = configForm,
        initialValues = mapOf("Designation" to "", "Prix" to "", "Stock" to ""),
        onDismissRequest = {
          isOpenForm=false
        },
        onSave = { mapResultat ->
            var designation=mapResultat["designation"] // 
            println(designation)
            isOpenForm=false
            //  mapResultat contient toutes les valeurs prêtes à être enregistrées !
        }
    )              
    
    `
  },
 
  table: {
    id: "table",
    name: "Table (Tableau)",
    description: "Affichage de données sous forme de tableau.",
    imageUrl: "/images/table/table.png",
    githubUrl: "",
    kotlinCode: `
    //Model 
    data class Product(val id: Int, val designation: String, val prix: Double, val stock: Int)
     //exemple de source de donnees
    val filterItem = listOf(
            Product(id = 1, designation = "Produit A", prix = 10.0, stock = 45),
            Product(id = 2, designation = "Produit B", prix = 100.0, stock = 15),
            Product(id = 3, designation = "Produit C", prix = 80.0, stock = 25),
            Product(id = 4, designation = "Produit D", prix = 65.0, stock = 5),
  )
            
     GenericTableComponent(
            items = filterItem,//source de donnees
            columns = listOf("ID", "Designation", "Prix", "Stock"),//on defint les colonnes de la table
            weights = listOf(0.1f, 0.4f, 0.25f, 0.25f), //on defint les poids de chaque colonne (somme = 1f)
            itemsPerPage = 12,//définir le nombre d'éléments par page par defaut c'est 10
            rowExtractor = { listOf(it.id.toString(), it.designation, "{it.prix} CHF", it.stock.toString()) }, 
            idExtractor = { it.id.toString() },
            contextActions = actionsClicDroit,
            onEdit = {

                // Dès qu'on clique sur modifier, on stocke la ligne sélectionnée et on ouvre la pop-up
            },
            onDelete = { 
            // Dès qu'on clique sur supprimer, on stocke la ligne sélectionnée et on ouvre la pop-up de confirmation
            },
            showDeleteButton = true //permet d'afficher et de masquer le bouton de suppression (utile pour les tableaux en lecture seule)
            showEditButton = true //permet d'afficher et de masquer le bouton de modification (utile pour les tableaux en lecture seule
        )
    "
    `
  },
  ProgressBar: {
    id: "ProgressBar",
    name: "Progress Bar (Barre de progression ou jauge)",
    description: "Affiche etat de progression d'une tâche.",
    imageUrl: "/images/jauge.PNG",
    githubUrl: "",
    kotlinCode: `
    GenericProgressBarComponent(
        progress = 0.82f,//valeur de progression (0 à 1f)
        textPosition = ProgressTextPosition.RIGHT,//NONE, CENTER, RIGHT, BOTTOM_RIGHT
        height = 16.dp  //hauteur du composant
     )`
  },
   buttonConfirm: {
    id: "buttonConfirm",
    name: "Button de confirmation ou d'annulation",
    description: "Montrer un bouton de confirmation ou d'annulation.",
    imageUrl: "/images/dialogue/confirm.PNG",
    githubUrl: "",
    kotlinCode: `
    GenericDialogComponent(
                isOpen = showDeleteDialog,
                title = "Suppression du produit",
                message = "Êtes-vous sûr de vouloir supprimer le produit  ?",
                type = DialogType.WARNING, // <-- Ici, on précise le type comme WARNING,
                onDismissRequest = { showDeleteDialog = false },//on masque le bouton si on annule
                confirmButtonText = "Supprimer",
                dismissButtonText = "Annuler",
                onConfirm = {
                     // Action à effectuer lors de la confirmation
                    showDeleteDialog = false // Masquer le bouton après la confirmation
                }

            )
    
                 // --- 2. POP-UP D'INFORMATION SIMPLE (INFO) ---
        GenericDialogComponent(
            isOpen = showInfoDialog,
            title = "Opération réussie",
            type = DialogType.INFO,
            message = "Les données ont été synchronisées avec succès sur le serveur central.",
            onDismissRequest = { showInfoDialog = false }
            // Pas de onConfirm -> Devient automatiquement une boîte d'alerte avec bouton unique "OK"
        )
   
   
    `
  },
  Agenda: {
    id: "Agenda",
    name: "Champs agenda ou planning",
    description: "Permet d'afficher un agenda ou un planning avec des événements.",
    imageUrl: "/images/agenda/Planning.PNG",
    githubUrl: "",
    kotlinCode: `
      // Liste d'événements de test (ex: Réservations de salles ou interventions Abrifeu)
    val mesEvenements = remember {
        mutableStateListOf(
            SchedulerEvent(
                id = "1",
                title = "Maintenance Salles",
                description = "Vérification des détecteurs",
                dayOfWeek = 1, // Lundi
                startHour = 9, startMinute = 0,
                endHour = 11, endMinute = 30,
                color = Color(0xFF0F2942) // Bleu nuit
            ),
            SchedulerEvent(
                id = "2",
                title = "Formation Incendie",
                description = "Équipe Resto HOTELSEN",
                dayOfWeek = 3, // Mercredi
                startHour = 14,
                endHour = 17,
                color = Color(0xFF10B981) // Vert
            ),
   )
  }
   //on dessine l'agenda avec les événements
  GenericCalendarSchedulerComponent(
                events = mesEvenements,
                startHour = 8,
                endHour = 18,
                onEventClick = { event ->
                    // Clic sur un rendez-vous -> Ouvre la fiche
                    selectedEvent = event
                    showDetailDialog = true
                },
                onCellClick = { day, hour ->
                    println("Clic cellule vide : Jour $day à . Idéal pour faire un bouton Ajouter !")
                }
            )

    `
  },
   Ruban: {
    id: "Ruban",
    name: "Champ ruban",
    description: "Le champ Ruban offre une fonctionnalité de menu supplémentaire à vos applications. Il permet de présenter dans une petite surface un grand nombre de champs rangés avec logique afin d'effectuer des choix.",
    imageUrl: "/images/ruban/ruban.PNG",
    githubUrl: "",
    kotlinCode: `
    GenericProgressBarComponent(
        progress = 0.82f,//valeur de progression (0 à 1f)
        textPosition = ProgressTextPosition.RIGHT,//NONE, CENTER, RIGHT, BOTTOM_RIGHT
        height = 16.dp  //hauteur du composant
     )`
  },
   Zonerepetee: {
    id: "Zonerepetee",
    name: "Champ Zone repetee:",
    description: " Similaire à un tableau mais beaucoup plus personnalisable graphiquement, idéal pour afficher une liste de fiches (ex: catalogue de produits avec image, prix et bouton.",
    imageUrl: "/images/repete/zonerepteVerticale.PNG",
    githubUrl: "",
    kotlinCode: `
    GenericProgressBarComponent(
        progress = 0.82f,//valeur de progression (0 à 1f)
        textPosition = ProgressTextPosition.RIGHT,//NONE, CENTER, RIGHT, BOTTOM_RIGHT
        height = 16.dp  //hauteur du composant
     )`
  },
  Interrupteur: {
    id: "Interrupteur:",
    name: "Champ Interrupteur:",
    description: "Utilisé comme un interrupteur moderne pour activer/désactiver une fonctionnalité.",
    imageUrl: "/images/repete/zonerepteVerticale.PNG",
    githubUrl: "",
    kotlinCode: `
    GenericProgressBarComponent(
        progress = 0.82f,//valeur de progression (0 à 1f)
        textPosition = ProgressTextPosition.RIGHT,//NONE, CENTER, RIGHT, BOTTOM_RIGHT
        height = 16.dp  //hauteur du composant
     )`
  },
    Dashboard: {
    id: "Dashboard",
    name: "Champ Dashboard:",
    description: "Le champ Tableau de bord permet de créer facilement des tableaux de bord que l'utilisateur final pourra personnaliser et adapter à ses besoins. L'utilisateur pourra par exemple déplacer les différents éléments du tableau de bord, décider des éléments à visualiser, Les éléments affichés dans le champ Tableau de bord sont des Widget",
    imageUrl: "/images/dashboard/dashboard.PNG",
    githubUrl: "",
    kotlinCode: `
    GenericProgressBarComponent(
        progress = 0.82f,//valeur de progression (0 à 1f)
        textPosition = ProgressTextPosition.RIGHT,//NONE, CENTER, RIGHT, BOTTOM_RIGHT
        height = 16.dp  //hauteur du composant
     )`
  },
};