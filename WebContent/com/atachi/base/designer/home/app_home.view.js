var ATTR_SET_PROJECTION = {
    String_1: true,
    String_2: true,
    String_3: true,
    Integer_1: true,
    Integer_2: true,
    Integer_3: true,
    Boolean_1: true,
    Boolean_2: true,
    Boolean_3: true,
    Float_1: true,
    Float_2: true,
    Float_3: true,
    Binary_1: true,
    Binary_2: true,
    Binary_3: true
};
sap.ui.jsview("com.atachi.base.designer.home.app_home", {
    getControllerName: function() {
        return "com.atachi.base.designer.home.app_home";
    },
    createContent: function(oController) {
        console.log("Current Screen: app_home.view.js");
        var rootAppLayout		= null;
        entityName				= null;
        treeArray				= null;
        var parenttaskarray 	= [];
        var appUserModel 		= new sap.ui.model.json.JSONModel();
        var treeViewCell 		= new sap.ui.commons.layout.MatrixLayoutCell();
        AttributeSetPanel 		= new sap.ui.commons.Panel();
        AttributeSetPanel.setTitle(new sap.ui.core.Title({
            text	: "Attribute Set"
        }));
        AttributeSetView = sap.ui.view({
            viewName	: "com.atachi.base.designer.home.attribute_set_modification",
            type		: sap.ui.core.mvc.ViewType.JS
        });
        AttributeSetPanel.addContent(AttributeSetView);
        console.log(' modifyApllicationHeader   ');
        loadAppUserData();
        console.log('loadAppUserData');
        sap.ui.getCore().attachValidationError(function(oEvent) {
            var oElement = oEvent.getParameter("element");
            mbox("ERROR", "Date Validation", "Please Select Valid Date!!!");
            oElement.setValueState("Error");
        });
        sap.ui.getCore().attachValidationSuccess(function(oEvent) {
            var oElement = oEvent.getParameter("element");
            oElement.setTooltip("");
            oElement.setValueState("None");
        });
        function loadAppUserData() {
            var viewData 				= {};
            viewData.EntityName 		= "ApplicationUser";
            viewData.Projection 		= {
                UserId	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "UserId",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                success			: function(data) {
                    appUserModel.setData({
                        appUserRows	: data
                    });
                    sap.ui.getCore().setModel(appUserModel, "appUserModel");
                    rootTree = new sap.ui.commons.Tree({});
                    rootTree = setTreeProperties(rootTree);
                    appUserNode = new sap.ui.commons.TreeNode({
                        text		: "Application User",
                        expanded	: true,
                        selected	: loadAppUserExplore
                    });
                    rootTree.addNode(appUserNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected	: loadAppUserModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "appUserModel>UserId");
                    oTreeNodeTemplate.setExpanded(false);
                    appUserNode.bindAggregation("nodes", "appUserModel>/appUserRows", oTreeNodeTemplate);
                    rootTree.collapseAll();
                    abbreviationNode = new sap.ui.commons.TreeNode({
                        text		: "Abbreviation",
                        expanded	: true,
                        selected	: loadAbbreviationViewExplore
                    });
                    rootTree.addNode(abbreviationNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected	: loadAbbreviationViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "abbreviationModel>AbbreviationName");
                    oTreeNodeTemplate.setExpanded(false);
                    abbreviationNode.bindAggregation("nodes", "abbreviationModel>/abbreviationRows", oTreeNodeTemplate);
                    bmrNode = new sap.ui.commons.TreeNode({
                        text		: "Bmr",
                        expanded	: true,
                        selected	: loadBmrViewExplore
                    });
                    rootTree.addNode(bmrNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected	: loadBmrViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "bmrModel>BmrName");
                    oTreeNodeTemplate.setExpanded(false);
                    bmrNode.bindAggregation("nodes", "bmrModel>/bmrRows", oTreeNodeTemplate);
                    bmritemNode = new sap.ui.commons.TreeNode({
                        text		: "Bmr Item",
                        expanded	: true,
                        selected	: loadBmrItemViewExplore
                    });
                    rootTree.addNode(bmritemNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadBmrItemViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "bmritemModel>BmrItemName");
                    oTreeNodeTemplate.setExpanded(false);
                    bmritemNode.bindAggregation("nodes", "bmritemModel>/bmritemRows", oTreeNodeTemplate);
                    bomNode = new sap.ui.commons.TreeNode({
                        text		: "Bom",
                        expanded	: true,
                        selected	: loadBomViewExplore
                    });
                    rootTree.addNode(bomNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected	: loadBomViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "bomModel>BomId");
                    oTreeNodeTemplate.setExpanded(false);
                    bomNode.bindAggregation("nodes", "bomModel>/bomRows", oTreeNodeTemplate);
                   
                    bmrQCNode = new sap.ui.commons.TreeNode({
                        text		: "Bmr QC",
                        expanded	: true,
                        selected	: loadBmrQCViewExplore
                    });
                    rootTree.addNode(bmrQCNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadBmrQCViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "bmrQCModel>BmrName");
                    oTreeNodeTemplate.setExpanded(false);
                    bmrQCNode.bindAggregation("nodes", "bmrQCModel>/bmrRows", oTreeNodeTemplate);
                    
                    bomItemNode = new sap.ui.commons.TreeNode({
                        text		: "Bom Item",
                        expanded	: true,
                        selected	: loadBomItemViewExplore
                    });
                    rootTree.addNode(bomItemNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadBomItemViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "bomItemModel>BomItemName");
                    oTreeNodeTemplate.setExpanded(false);
                    bomItemNode.bindAggregation("nodes", "bomItemModel>/bomItemRows", oTreeNodeTemplate);
                    bmritemQCNode = new sap.ui.commons.TreeNode({
                        text		: "Bmr Item QC",
                        expanded	: true,
                        selected	: loadBmrItemQCViewExplore
                    });
                    rootTree.addNode(bmritemQCNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadBmrItemQCViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "bmritemQCModel>BmrItemName");
                    oTreeNodeTemplate.setExpanded(false);
                    bmritemQCNode.bindAggregation("nodes", "bmritemQCModel>/bmritemRows", oTreeNodeTemplate);
                    
                    certificationNode = new sap.ui.commons.TreeNode({
                        text		: "Certification",
                        expanded	: true,
                        selected	: loadCertificationViewExplore
                    });
                    rootTree.addNode(certificationNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadCertificationViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "certificationModel>CertificationName");
                    oTreeNodeTemplate.setExpanded(false);
                    certificationNode.bindAggregation("nodes", "certificationModel>/certificationRows", oTreeNodeTemplate);
                    checkListNode = new sap.ui.commons.TreeNode({
                        text		: "Check List",
                        expanded	: true,
                        selected	: loadCheckListViewExplore
                    });
                    rootTree.addNode(checkListNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadCheckListViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "checkListModel>CheckListName");
                    oTreeNodeTemplate.setExpanded(false);
                    checkListNode.bindAggregation("nodes", "checkListModel>/checkListRows", oTreeNodeTemplate);
                    configurationNode = new sap.ui.commons.TreeNode({
                        text		: "Configuration",
                        expanded	: true,
                        selected	: loadConfigurationViewExplore
                    });
                    rootTree.addNode(configurationNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadConfigurationViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "configurationModel>ConfigurationName");
                    oTreeNodeTemplate.setExpanded(false);
                    configurationNode.bindAggregation("nodes", "configurationModel>/configurationRows", oTreeNodeTemplate);
                    customerNode = new sap.ui.commons.TreeNode({
                        text		: "Customer",
                        expanded	: true,
                        selected	: loadCustomerViewExplore
                    });
                    rootTree.addNode(customerNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadCustomerViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "customerModel>CustomerName");
                    oTreeNodeTemplate.setExpanded(false);
                    customerNode.bindAggregation("nodes", "customerModel>/customerRows", oTreeNodeTemplate);
                   
                    dcsNode = new sap.ui.commons.TreeNode({
                        text		: "Data Collection Set",
                        expanded	: true,
                        selected	: loadDcsViewExplore
                    });
                    rootTree.addNode(dcsNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadDcsViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "dcsModel>DcsName");
                    oTreeNodeTemplate.setExpanded(false);
                    dcsNode.bindAggregation("nodes", "dcsModel>/dcsRows", oTreeNodeTemplate);
                    
                    designerHierarchyNode = new sap.ui.commons.TreeNode({
                        text		: "Designer Hierarchy",
                        expanded	: true,
                        selected	: loadDesignerHierarchyViewExplore
                    });
                    rootTree.addNode(designerHierarchyNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loaddesignerHierarchyViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "designerHierarchyModel>DesignerHierarchyName");
                    oTreeNodeTemplate.setExpanded(false);
                    designerHierarchyNode.bindAggregation("nodes", "designerHierarchyModel>/designerHierarchyRows", oTreeNodeTemplate);
                   
                    emailNode = new sap.ui.commons.TreeNode({
                        text		: "Email",
                        expanded	: true,
                        selected	: loadEmailViewExplore
                    });
                    rootTree.addNode(emailNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadEmailViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "emailModel>EmailName");
                    oTreeNodeTemplate.setExpanded(false);
                    emailNode.bindAggregation("nodes", "emailModel>/emailRows", oTreeNodeTemplate);
                    
                    eProcedureNode = new sap.ui.commons.TreeNode({
                        text		: "EProcedure",
                        expanded	: true,
                        selected	: loadEProcedureViewExplore
                    });
                    rootTree.addNode(eProcedureNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadEProcedureViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "eProcedureModel>EProcedureName");
                    oTreeNodeTemplate.setExpanded(false);
                    eProcedureNode.bindAggregation("nodes", "eProcedureModel>/eProcedureRows", oTreeNodeTemplate);
                    
                    equipmentNode = new sap.ui.commons.TreeNode({
                        text		: "Equipment",
                        expanded	: true,
                        selected	: loadEquipmentViewExplore
                    });
                    rootTree.addNode(equipmentNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadEquipmentViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "equipmentModel>EquipmentName");
                    oTreeNodeTemplate.setExpanded(false);
                    equipmentNode.bindAggregation("nodes", "equipmentModel>/equipmentRows", oTreeNodeTemplate);
                    
                    equipmentCategoryNode = new sap.ui.commons.TreeNode({
                        text		: "Equipment Category",
                        expanded	: true,
                        selected	: loadEquipmentCategoryViewExplore
                    });
                    rootTree.addNode(equipmentCategoryNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadEquipmentCategoryViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "equipmentCategoryModel>EquipmentCategoryName");
                    oTreeNodeTemplate.setExpanded(false);
                    equipmentCategoryNode.bindAggregation("nodes", "equipmentCategoryModel>/equipmentCategoryRows", oTreeNodeTemplate);
                   
                    factoryNode = new sap.ui.commons.TreeNode({
                        text		: "Factory",
                        expanded	: true,
                        selected	: loadFactoryViewExplore
                    });
                    rootTree.addNode(factoryNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadFactoryViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "factoryModel>FactoryName");
                    oTreeNodeTemplate.setExpanded(false);
                    factoryNode.bindAggregation("nodes", "factoryModel>/factoryRows", oTreeNodeTemplate);
                    
                    formulaNode = new sap.ui.commons.TreeNode({
                        text		: "Formula",
                        expanded	: true,
                        selected	: loadFormulaViewExplore
                    });
                    rootTree.addNode(formulaNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadFormulaViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "formulaModel>FormulaName");
                    oTreeNodeTemplate.setExpanded(false);
                    formulaNode.bindAggregation("nodes", "formulaModel>/formulaRows", oTreeNodeTemplate);
                    
                    groupNode = new sap.ui.commons.TreeNode({
                        text		: "Groups",
                        expanded	: true,
                        selected	: loadGroupViewExplore
                    });
                    rootTree.addNode(groupNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadGroupViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "groupModel>GroupName");
                    oTreeNodeTemplate.setExpanded(false);
                    groupNode.bindAggregation("nodes", "groupModel>/groupRows", oTreeNodeTemplate);
                    
                    industryNode = new sap.ui.commons.TreeNode({
                        text		: "Industry",
                        expanded	: true,
                        selected	: loadIndustryViewExplore
                    });
                    rootTree.addNode(industryNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadIndustryViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "industryModel>IndustryName");
                    oTreeNodeTemplate.setExpanded(false);
                    industryNode.bindAggregation("nodes", "industryModel>/industryRows", oTreeNodeTemplate);
                    
                    PLCTagNode = new sap.ui.commons.TreeNode({
                        text: "KepwarePLCFieldData",
                        expanded: true,
                        selected: loadPLCViewExplore
                    });
                    rootTree.addNode(PLCTagNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPLCViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "PLCTagModel>TagName");
                    oTreeNodeTemplate.setExpanded(false);
                    PLCTagNode.bindAggregation("nodes", "PLCTagModel>/PLCTagNamerows", oTreeNodeTemplate);
                   
                    labelNode = new sap.ui.commons.TreeNode({
                        text		: "Label",
                        expanded	: true,
                        selected	: loadLabelViewExplore
                    });
                    rootTree.addNode(labelNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadLabelViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "labelModel>LabelName");
                    oTreeNodeTemplate.setExpanded(false);
                    labelNode.bindAggregation("nodes", "labelModel>/labelRows", oTreeNodeTemplate);
                    
                    lccNode = new sap.ui.commons.TreeNode({
                        text		: "Line Clearance Check",
                        expanded	: true,
                        selected	: loadLccViewExplore
                    });
                    rootTree.addNode(lccNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadLccViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "lccModel>LccName");
                    oTreeNodeTemplate.setExpanded(false);
                    lccNode.bindAggregation("nodes", "lccModel>/lccRows", oTreeNodeTemplate);
                    
                    manufacturerNode = new sap.ui.commons.TreeNode({
                        text		: "Manufacturer",
                        expanded	: true,
                        selected	: loadManufacturerViewExplore
                    });
                    rootTree.addNode(manufacturerNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadManufacturerViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "manufacturerModel>ManufacturerName");
                    oTreeNodeTemplate.setExpanded(false);
                    manufacturerNode.bindAggregation("nodes", "manufacturerModel>/manufacturerRows", oTreeNodeTemplate);
                    
                    operationNode = new sap.ui.commons.TreeNode({
                        text		: "Operation",
                        expanded	: true,
                        selected	: loadOperationViewExplore
                    });
                    rootTree.addNode(operationNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadOperationViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "operationModel>OperationName");
                    oTreeNodeTemplate.setExpanded(false);
                    operationNode.bindAggregation("nodes", "operationModel>/operationRows", oTreeNodeTemplate);
                   
                    operationQCNode = new sap.ui.commons.TreeNode({
                        text		: "Operation QC",
                        expanded	: true,
                        selected	: loadOperationQCViewExplore
                    });
                    rootTree.addNode(operationQCNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadOperationQCViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "operationQCModel>OperationName");
                    oTreeNodeTemplate.setExpanded(false);
                    operationQCNode.bindAggregation("nodes", "operationQCModel>/operationRows", oTreeNodeTemplate);
                    
                    packingMaterialNode = new sap.ui.commons.TreeNode({
                        text		: "Packing Material",
                        expanded	: true,
                        selected	: loadPackingMaterialViewExplore
                    });
                    rootTree.addNode(packingMaterialNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPackingMaterialViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "packingMaterialModel>PackingMaterialName");
                    oTreeNodeTemplate.setExpanded(false);
                    packingMaterialNode.bindAggregation("nodes", "packingMaterialModel>/packingMaterialRows", oTreeNodeTemplate);
                    
                    pageDetailsNode = new sap.ui.commons.TreeNode({
                        text		: "Page Details",
                        expanded	: true,
                        selected	: loadPageDetailsViewExplore
                    });
                    rootTree.addNode(pageDetailsNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPageDetailsViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "pageDetailsModel>PageDetailsName");
                    oTreeNodeTemplate.setExpanded(false);
                    pageDetailsNode.bindAggregation("nodes", "pageDetailsModel>/pageDetailsRows", oTreeNodeTemplate);
                    
                    partNode = new sap.ui.commons.TreeNode({
                        text		: "Part",
                        expanded	: true,
                        selected	: loadPartsViewExplore
                    });
                    rootTree.addNode(partNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPartsViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "partModel>PartId");
                    oTreeNodeTemplate.setExpanded(false);
                    partNode.bindAggregation("nodes", "partModel>/partRows", oTreeNodeTemplate);
                   
                    pbomNode = new sap.ui.commons.TreeNode({
                        text		: "Pbom",
                        expanded	: true,
                        selected	: loadPbomViewExplore
                    });
                    rootTree.addNode(pbomNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPbomViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "pbomModel>PbomId");
                    oTreeNodeTemplate.setExpanded(false);
                    pbomNode.bindAggregation("nodes", "pbomModel>/pbomRows", oTreeNodeTemplate);
                    
                    pbomItemNode = new sap.ui.commons.TreeNode({
                        text		: "Pbom Item",
                        expanded	: true,
                        selected	: loadPbomItemViewExplore
                    });
                    rootTree.addNode(pbomItemNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPbomItemViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "pbomItemModel>PbomItemName");
                    oTreeNodeTemplate.setExpanded(false);
                    pbomItemNode.bindAggregation("nodes", "pbomItemModel>/pbomItemRows", oTreeNodeTemplate);
                    
                    pdsNode = new sap.ui.commons.TreeNode({
                        text		: "Process Data Set",
                        expanded	: true,
                        selected	: loadPdsViewExplore
                    });
                    rootTree.addNode(pdsNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPdsViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "pdsModel>PdsName");
                    oTreeNodeTemplate.setExpanded(false);
                    pdsNode.bindAggregation("nodes", "pdsModel>/pdsRows", oTreeNodeTemplate);
                    
                    pdsQCNode = new sap.ui.commons.TreeNode({
                        text		: "Process Data Set QC",
                        expanded	: true,
                        selected	: loadPdsQCViewExplore
                    });
                    rootTree.addNode(pdsQCNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPdsQCViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "pdsQCModel>PdsName");
                    oTreeNodeTemplate.setExpanded(false);
                    pdsQCNode.bindAggregation("nodes", "pdsQCModel>/pdsRows", oTreeNodeTemplate);
                    
                    prefixNode = new sap.ui.commons.TreeNode({
                        text		: "Prefix",
                        expanded	: true,
                        selected	: loadPrefixViewExplore
                    });
                    rootTree.addNode(prefixNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPrefixViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "prefixModel>PrefixName");
                    oTreeNodeTemplate.setExpanded(false);
                    prefixNode.bindAggregation("nodes", "prefixModel>/prefixRows", oTreeNodeTemplate);
                   
                    privilegesNode = new sap.ui.commons.TreeNode({
                        text		: "Privileges",
                        expanded	: true,
                        selected	: loadPrivilegesViewExplore
                    });
                    rootTree.addNode(privilegesNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadPrivilegesViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "privilegesModel>PrivilegesName");
                    oTreeNodeTemplate.setExpanded(false);
                    privilegesNode.bindAggregation("nodes", "privilegesModel>/privilegesRows", oTreeNodeTemplate);
                    
                    productionLineNode = new sap.ui.commons.TreeNode({
                        text		: "Production Line",
                        expanded	: true,
                        selected	: loadProductionLineViewExplore
                    });
                    rootTree.addNode(productionLineNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadProductionLineViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "productionLineModel>ProductionLineName");
                    oTreeNodeTemplate.setExpanded(false);
                    productionLineNode.bindAggregation("nodes", "productionLineModel>/productionLineRows", oTreeNodeTemplate);
                   
                    ProjectNode = new sap.ui.commons.TreeNode({
                        text		: "Project",
                        expanded	: true,
                        selected	: loadProjectViewExplore
                    });
                    rootTree.addNode(ProjectNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadProjectViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "ProjectModel>ProjectName");
                    oTreeNodeTemplate.setExpanded(false);
                    ProjectNode.bindAggregation("nodes", "ProjectModel>/ProjectRows", oTreeNodeTemplate);
                   
                    reasonCodesNode = new sap.ui.commons.TreeNode({
                        text		: "Reason Codes",
                        expanded	: true,
                        selected	: loadReasonCodesViewExplore
                    });
                    rootTree.addNode(reasonCodesNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadReasonCodesViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "reasonCodesModel>ReasonCodesName");
                    oTreeNodeTemplate.setExpanded(false);
                    reasonCodesNode.bindAggregation("nodes", "reasonCodesModel>/reasonCodesRows", oTreeNodeTemplate);
                    
                    rolesNode = new sap.ui.commons.TreeNode({
                        text		: "Roles",
                        expanded	: true,
                        selected	: loadRolesViewExplore
                    });
                    rootTree.addNode(rolesNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadRolesViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "rolesModel>RolesName");
                    oTreeNodeTemplate.setExpanded(false);
                    rolesNode.bindAggregation("nodes", "rolesModel>/rolesRows", oTreeNodeTemplate);
                    
                    ruleNode = new sap.ui.commons.TreeNode({
                        text		: "Rule",
                        expanded	: true,
                        selected	: loadRuleViewExplore
                    });
                    rootTree.addNode(ruleNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadRuleViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "ruleModel>RuleName");
                    oTreeNodeTemplate.setExpanded(false);
                    ruleNode.bindAggregation("nodes", "ruleModel>/ruleRows", oTreeNodeTemplate);
                   
                    samplingNode = new sap.ui.commons.TreeNode({
                        text		: "Sampling Plan",
                        expanded	: true,
                        selected	: loadSamplingViewExplore
                    });
                    rootTree.addNode(samplingNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadSamplingViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "samplingplanModel>SamplingPlanName");
                    oTreeNodeTemplate.setExpanded(false);
                    samplingNode.bindAggregation("nodes", "samplingplanModel>/samplingRows", oTreeNodeTemplate);
                    
                    shiftNode = new sap.ui.commons.TreeNode({
                        text		: "Shift",
                        expanded	: true,
                        selected	: loadShiftViewExplore
                    });
                    rootTree.addNode(shiftNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadShiftViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "shiftModel>ShiftName");
                    oTreeNodeTemplate.setExpanded(false);
                    shiftNode.bindAggregation("nodes", "shiftModel>/shiftRows", oTreeNodeTemplate);
                    
                    specificationNode = new sap.ui.commons.TreeNode({
                        text		: "Specification",
                        expanded	: true,
                        selected	: loadSpecificationViewExplore
                    });
                    rootTree.addNode(specificationNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadSpecificationViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "specificationModel>SpecificationName");
                    oTreeNodeTemplate.setExpanded(false);
                    specificationNode.bindAggregation("nodes", "specificationModel>/specificationRows", oTreeNodeTemplate);
                    
                    supplierNode = new sap.ui.commons.TreeNode({
                        text		: "Supplier",
                        expanded	: true,
                        selected	: loadSupplierViewExplore
                    });
                    rootTree.addNode(supplierNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadSupplierViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "supplierModel>SupplierName");
                    oTreeNodeTemplate.setExpanded(false);
                    supplierNode.bindAggregation("nodes", "supplierModel>/supplierRows", oTreeNodeTemplate);
                    
                    TaskNode = new sap.ui.commons.TreeNode({
                        text		: "Task",
                        expanded	: true,
                        selected	: loadTaskViewExplore
                    });
                    //rootTree.addNode(TaskNode);
                    oTreeNodeTemplate2 = new sap.ui.commons.TreeNode({
                        selected: loadTaskViewModification
                    });
                   
                    transporterNode = new sap.ui.commons.TreeNode({
                        text		: "Transporter",
                        expanded	: true,
                        selected	: loadTransporterViewExplore
                    });
                    rootTree.addNode(transporterNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadTransporterViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "transporterModel>TransporterName");
                    oTreeNodeTemplate.setExpanded(false);
                    transporterNode.bindAggregation("nodes", "transporterModel>/transporterRows", oTreeNodeTemplate);
                   
                    uomNode = new sap.ui.commons.TreeNode({
                        text		: "UOM",
                        expanded	: true,
                        selected	: loadUOMViewExplore
                    });
                    rootTree.addNode(uomNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadUOMViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "uomModel>UOMName");
                    oTreeNodeTemplate.setExpanded(false);
                    uomNode.bindAggregation("nodes", "uomModel>/uomRows", oTreeNodeTemplate);
                    
                    workInsNode = new sap.ui.commons.TreeNode({
                        text		: "Work Instruction",
                        expanded	: true,
                        selected	: loadWorkInsViewExplore
                    });
                    rootTree.addNode(workInsNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadWorkInsViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "workInsModel>WorkInstructionName");
                    oTreeNodeTemplate.setExpanded(false);
                    workInsNode.bindAggregation("nodes", "workInsModel>/workInsRows", oTreeNodeTemplate);
                   
                    workCenterNode = new sap.ui.commons.TreeNode({
                        text		: "Work Center",
                        expanded	: true,
                        selected	: loadWorkCenterViewExplore
                    });
                    rootTree.addNode(workCenterNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadWorkCenterViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "workCenterModel>WorkCenterName");
                    oTreeNodeTemplate.setExpanded(false);
                    workCenterNode.bindAggregation("nodes", "workCenterModel>/workCenterRows", oTreeNodeTemplate);
                    
                    workflowNode = new sap.ui.commons.TreeNode({
                        text		: "Work flow",
                        expanded	: true,
                        selected	: loadWorkflowViewExplore
                    });
                    rootTree.addNode(workflowNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected	: loadWorkflowViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "workflowModel>WorkflowName");
                    oTreeNodeTemplate.setExpanded(false);
                    workflowNode.bindAggregation("nodes", "workflowModel>/workflowRows", oTreeNodeTemplate);
                   
                    ycrNode = new sap.ui.commons.TreeNode({
                        text		: "YCR",
                        expanded	: true,
                        selected	: loadYcrViewExplore
                    });
                    rootTree.addNode(ycrNode);
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadYcrViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "ycrModel>YcrName");
                    oTreeNodeTemplate.setExpanded(false);
                    ycrNode.bindAggregation("nodes", "ycrModel>/ycrRows", oTreeNodeTemplate);
                   
                    ycrQCNode = new sap.ui.commons.TreeNode({
                        text		: "YCR QC",
                        expanded	: true,
                        selected	: loadYcrQCViewExplore
                    });
                    rootTree.addNode(ycrQCNode);
                    console.log('rootTreeenddd', rootTree)
                    console.log('rootTreeend', rootTree.getNodes().sort())
                    var oTreeNodeTemplate = new sap.ui.commons.TreeNode({
                        selected: loadYcrQCViewModification
                    });
                    oTreeNodeTemplate.bindProperty("text", "ycrQCModel>YcrName");
                    oTreeNodeTemplate.setExpanded(false);
                    ycrQCNode.bindAggregation("nodes", "ycrQCModel>/ycrRows", oTreeNodeTemplate);
                    
                    treeVerLayout = new sap.ui.layout.VerticalLayout({
                        width	: "190px"
                    });
                    treeArray = [appUserNode, bomNode, TaskNode, bomItemNode, pbomNode, pbomItemNode, bmrNode, bmritemNode, eProcedureNode,
                        prefixNode, factoryNode, groupNode, industryNode, labelNode, operationNode, pageDetailsNode,
                        customerNode, manufacturerNode, transporterNode, supplierNode, partNode, packingMaterialNode,
                        equipmentNode, abbreviationNode, equipmentCategoryNode, privilegesNode, productionLineNode,
                        reasonCodesNode, rolesNode, specificationNode, samplingNode, workflowNode, workInsNode,
                        workCenterNode, uomNode, dcsNode, emailNode, certificationNode, ruleNode, checkListNode,
                        configurationNode, designerHierarchyNode
                    ];
                    treeVerLayout.addContent(rootTree);
                    var treeViewCellPanel = new sap.ui.commons.Panel();
                    treeViewCellPanel.setTitle(new sap.ui.core.Title({
                        text: "Designer Objects"
                    }));
                    treeViewCellPanel.addContent(treeVerLayout);
                    treeViewCellPanel.setHeight("464px");
                    treeViewCell.addContent(treeViewCellPanel);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function setTreeProperties(treeObj) {
            treeObj.setShowHeader(false);
            treeObj.setWidth("190px");
            treeObj.setShowHeaderIcons(true);
            treeObj.setShowHorizontalScrollbar(false);
            treeObj.destroyNodes();
            return treeObj;
        }

        function collapseOtherNodes(excludeNode) {
        	
        	console.log('collapseOtherNodes: 1');
            for (var nodeIndex = 0; nodeIndex < treeArray.length; nodeIndex++) {
                if (treeArray[nodeIndex] != excludeNode) {
                    treeArray[nodeIndex].collapse();
                } else {
                    treeArray[nodeIndex].expand();
                }
            }
        }

        function createAuditPanel() {
            auditView = sap.ui.view({
                viewName: "com.atachi.base.designer.home.audit",
                type: sap.ui.core.mvc.ViewType.JS
            });
            auditPanel = new sap.ui.commons.Panel();
            auditPanel.setTitle(new sap.ui.core.Title({
                text: "Audit "
            }));
            auditPanel.addContent(auditView);
        }

        function loadUOMViewModification(oControlEvent) {
                collapseOtherNodes(uomNode);
                entityName = "UOM";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj = createPanelAndView("UOM Add Or Remove ", "com.atachi.base.designer.uom.uom_modification");
                setLayoutAddOrRemove(panelObj);
            }
      
        function loadUOMViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var uomModel 				= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "UOM";
            if (FILTER.UOM) {
                viewData.Condition 		= [{
                    ColumnName	: FILTER.UOM.ColumnName,
                    Value		: FILTER.UOM.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                UOMName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "UOMName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    uomModel.setData({
                        uomRows: data
                    });
                    sap.ui.getCore().setModel(uomModel, "uomModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("UOM Explore ", "com.atachi.base.designer.uom.uom_explore");
                        setLayoutExplore(panelObj);
                        uomNode.expand();
                    } else {
                        panelObj = createPanelAndView("UOM Add Or Remove ", "com.atachi.base.designer.uom.uom_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error			: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(uomNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadAbbreviationViewModification(oControlEvent) {
                collapseOtherNodes(abbreviationNode);
                entityName 			= "Abbreviation";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj			= createPanelAndView("Abbreviation Add Or Remove ", "com.atachi.base.designer.abbreviation.abbreviation_modification");
                setLayoutAddOrRemove(panelObj);
            }
           
        function loadAbbreviationViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var abbreviationModel 		= new sap.ui.model.json.JSONModel();
            var viewData				= {};
            viewData.EntityName 		= "Abbreviation";
            if (FILTER.Abbreviation) {
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Abbreviation.ColumnName,
                    Value		: FILTER.Abbreviation.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                AbbreviationName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "AbbreviationName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    abbreviationModel.setData({
                        abbreviationRows: data
                    });
                    sap.ui.getCore().setModel(abbreviationModel, "abbreviationModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Abbreviation Explore ", "com.atachi.base.designer.abbreviation.abbreviation_explore");
                        setLayoutExplore(panelObj);
                        abbreviationNode.expand();
                    } else {
                        panelObj = createPanelAndView("Abbreviation Add Or Remove ", "com.atachi.base.designer.abbreviation.abbreviation_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(abbreviationNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadSpecificationViewModification(oControlEvent) {
                collapseOtherNodes(specificationNode);
                entityName 			= "Specification";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Specification Add Or Remove ", "com.atachi.base.designer.specification.specification_modification");
                setLayoutAddOrRemove(panelObj);
            }
      
        function loadSpecificationViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var specificationModel 		= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Specification";
            if (FILTER.Specification) 	{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Specification.ColumnName,
                    Value		: FILTER.Specification.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                SpecificationName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "SpecificationName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    specificationModel.setData({
                        specificationRows: data
                    });
                    sap.ui.getCore().setModel(specificationModel, "specificationModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Specification Explore ", "com.atachi.base.designer.specification.specification_explore");
                        setLayoutExplore(panelObj);
                        specificationNode.expand();
                    } else {
                        panelObj = createPanelAndView("Specification Add Or Remove ", "com.atachi.base.designer.specification.specification_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error		: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(specificationNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadSamplingViewModification(oControlEvent) {
                collapseOtherNodes(samplingNode);
                entityName 			= "SamplingPlan";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("SamplingPlan Add Or Remove ", "com.atachi.base.designer.sampling.sampling_modification");
                setLayoutAddOrRemove(panelObj);
            }
            
        function loadSamplingViewExplore(oControlEvent) {
                objectKeyGlobal 			= oControlEvent.getSource().getText();
                var samplingplanModel 		= new sap.ui.model.json.JSONModel();
                var viewData 				= {};
                viewData.EntityName			= "SamplingPlan";
                if (FILTER.SamplingPlan) 	{
                    viewData.Condition 		= [{
                        ColumnName		: FILTER.SamplingPlan.ColumnName,
                        Value			: FILTER.SamplingPlan.Value,
                        ConType			: "like"
                    }];
                }
                viewData.Projection 		= {
                    SamplingPlanName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "SamplingPlanName",
                    Desc		: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        samplingplanModel.setData({
                            samplingRows	: data
                        });
                        sap.ui.getCore().setModel(samplingplanModel, "samplingplanModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("SamplingPlan Explore ", "com.atachi.base.designer.sampling.sampling_explore");
                            setLayoutExplore(panelObj);
                            samplingNode.expand();
                        } else {
                            panelObj = createPanelAndView("SamplingPlan Add Or Remove ", "com.atachi.base.designer.sampling.sampling_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
                collapseOtherNodes(samplingNode);
                setAndDisableEntity(objectKeyGlobal);
            }
        function loadShiftViewModification(oControlEvent) {
                collapseOtherNodes(shiftNode);
                entityName 			= "Shift";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Shift Add Or Remove ", "com.atachi.base.designer.shift.shift_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadShiftViewExplore(oControlEvent) {
                objectKeyGlobal 			= oControlEvent.getSource().getText();
                var shiftModel 				= new sap.ui.model.json.JSONModel();
                var viewData 				= {};
                viewData.EntityName 		= "Shift";
                if (FILTER.Shift) 			{
                    viewData.Condition 		= [{
                        ColumnName	: FILTER.Shift.ColumnName,
                        Value		: FILTER.Shift.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 		= {
                    ShiftName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "ShiftName",
                    Desc		: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        shiftModel.setData({
                            shiftRows	: data
                        });
                        sap.ui.getCore().setModel(shiftModel, "shiftModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Shift Explore ", "com.atachi.base.designer.shift.shift_explore");
                            setLayoutExplore(panelObj);
                            shiftNode.expand();
                        } else {
                            panelObj = createPanelAndView("Shift Add Or Remove ", "com.atachi.base.designer.shift.shift_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error		: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
                collapseOtherNodes(shiftNode);
                setAndDisableEntity(objectKeyGlobal);
            }
           
        function loaddesignerHierarchyViewModification(oControlEvent) {
                collapseOtherNodes(designerHierarchyNode);
                entityName 				= "DesignerHierarchy";
                objectKeyGlobal 		= oControlEvent.getSource().getText();
                panelObj 				= createPanelAndView("Designer Hierarchy Add Or Remove ", "com.atachi.base.designer.DesignerHierarchy.designerHierarchy_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadDesignerHierarchyViewExplore(oControlEvent) {
                objectKeyGlobal 					= oControlEvent.getSource().getText();
                var designerHierarchyModel 			= new sap.ui.model.json.JSONModel();
                var viewData 						= {};
                viewData.EntityName 				= "DesignerHierarchy";
                if (FILTER.DesignerHierarchy) 		{
                    viewData.Condition 				= [{
                        ColumnName	: FILTER.DesignerHierarchy.ColumnName,
                        Value		: FILTER.DesignerHierarchy.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 				= {
                    DesignerHierarchyName	: true
                };
                viewData.OrderBy 					= [{
                    ColumnName	: "DesignerHierarchyName",
                    Desc		: false
                }];
                viewData.schemaName 				= schemaPackName;
                viewData.cdsName 					= cdsName; 
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        console.log('DesignerHierarchy: ', data);
                        designerHierarchyModel.setData({
                            designerHierarchyRows: data
                        });
                        sap.ui.getCore().setModel(designerHierarchyModel, "designerHierarchyModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj 		= createPanelAndView("DesignerHierarchy Explore ", "com.atachi.base.designer.DesignerHierarchy.designerHierarchy_explore");
                            console.log('DesignerHierarchy 1: ');
                            setLayoutExplore(panelObj);
                            console.log('DesignerHierarchy 2: ');
                            designerHierarchyNode.expand();
                            console.log('DesignerHierarchy 3: ');
                        } else {
                            console.log('DesignerHierarchy 4: ');
                            panelObj = createPanelAndView("DesignerHierarchy Add Or Remove ", "com.atachi.base.designer.DesignerHierarchy.designerHierarchy_modification");
                            console.log('DesignerHierarchy 5: ');
                            setLayoutAddOrRemove(panelObj);
                            console.log('DesignerHierarchy 6: ');
                        }
                    },
                    error			: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
                collapseOtherNodes(designerHierarchyNode);
                setAndDisableEntity(objectKeyGlobal);
            }
           
        function loadProductionLineViewModification(oControlEvent) {
                collapseOtherNodes(productionLineNode);
                entityName 			= "ProductionLine";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("ProductionLine Add Or Remove ", "com.atachi.base.designer.production_line.production_line_modification");
                setLayoutAddOrRemove(panelObj);
            }
            
        function loadProductionLineViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var productionLineModel 	= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "ProductionLine";
            if (FILTER.ProductionLine) {
                viewData.Condition 		= [{
                    ColumnName	: FILTER.ProductionLine.ColumnName,
                    Value		: FILTER.ProductionLine.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection = {
                ProductionLineName	: true
            };
            viewData.OrderBy = [{
                ColumnName	: "ProductionLineName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    productionLineModel.setData({
                        productionLineRows	: data
                    });
                    sap.ui.getCore().setModel(productionLineModel, "productionLineModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("ProductionLine Explore ", "com.atachi.base.designer.production_line.production_line_explore");
                        setLayoutExplore(panelObj);
                        productionLineNode.expand();
                    } else {
                        panelObj = createPanelAndView("ProductionLine Add Or Remove ", "com.atachi.base.designer.production_line.production_line_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error		: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(productionLineNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadPageDetailsViewModification(oControlEvent) {
                collapseOtherNodes(pageDetailsNode);
                entityName 			= "PageDetails";
                objectKeyGlobal		= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("PageDetails Add Or Remove ", "com.atachi.base.designer.pageDetails.pageDetails_modification");
                setLayoutAddOrRemove(panelObj);
            }
            
        function loadPageDetailsViewExplore(oControlEvent) {
                objectKeyGlobal 			= oControlEvent.getSource().getText();
                var pageDetailsModel 		= new sap.ui.model.json.JSONModel();
                var viewData 				= {};
                viewData.EntityName 		= "PageDetails";
                if (FILTER.PageDetails) 	{
                    viewData.Condition 		= [{
                        ColumnName	: FILTER.PageDetails.ColumnName,
                        Value		: FILTER.PageDetails.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 		= {
                    PageDetailsName	: true
                };
                viewData.OrderBy = [{
                    ColumnName		: "PageDetailsName",
                    Desc			: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type				: "POST",
                    url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType			: "application/json",
                    data				: JSON.stringify(viewData),
                    dataType			: "json",
                    beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success				: function(data) {
                        pageDetailsModel.setData({
                            pageDetailsRows	: data
                        });
                        sap.ui.getCore().setModel(pageDetailsModel, "pageDetailsModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj 		= createPanelAndView("PageDetails Explore ", "com.atachi.base.designer.pageDetails.pageDetails_explore");
                            setLayoutExplore(panelObj);
                            pageDetailsNode.expand();
                        } else {
                            panelObj = createPanelAndView("PageDetails Add Or Remove ", "com.atachi.base.designer.pageDetails.pageDetails_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error		: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
                collapseOtherNodes(pageDetailsNode);
                setAndDisableEntity(objectKeyGlobal);
            }
            
        function loadWorkCenterViewModification(oControlEvent) {
                collapseOtherNodes(workCenterNode);
                entityName 			= "WorkCenter";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("WorkCenter Add Or Remove ", "com.atachi.base.designer.workCenter.workCenter_modification");
                setLayoutAddOrRemove(panelObj);
            }
         
        function loadWorkCenterViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var workCenterModel 		= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "WorkCenter";
            if (FILTER.WorkCenter) 		{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.WorkCenter.ColumnName,
                    Value		: FILTER.WorkCenter.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                WorkCenterName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "WorkCenterName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    workCenterModel.setData({
                        workCenterRows	: data
                    });
                    sap.ui.getCore().setModel(workCenterModel, "workCenterModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("WorkCenter Explore ", "com.atachi.base.designer.workCenter.workCenter_explore");
                        setLayoutExplore(panelObj);
                        workCenterNode.expand();
                    } else {
                        panelObj = createPanelAndView("WorkCenter Add Or Remove ", "com.atachi.base.designer.workCenter.workCenter_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error		: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(workCenterNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadReasonCodesViewModification(oControlEvent) {
                collapseOtherNodes(reasonCodesNode);
                entityName 			= "ReasonCodes";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("ReasonCodes Add Or Remove ", "com.atachi.base.designer.reasonCodes.reasonCodes_modification");
                setLayoutAddOrRemove(panelObj);
            }
          
        function loadReasonCodesViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var reasonCodesModel 		= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "ReasonCodes";
            if (FILTER.ReasonCodes) 	{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.ReasonCodes.ColumnName,
                    Value		: FILTER.ReasonCodes.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                ReasonCodesName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "ReasonCodesName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    reasonCodesModel.setData({
                        reasonCodesRows: data
                    });
                    sap.ui.getCore().setModel(reasonCodesModel, "reasonCodesModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("ReasonCodes Explore ", "com.atachi.base.designer.reasonCodes.reasonCodes_explore");
                        setLayoutExplore(panelObj);
                        reasonCodesNode.expand();
                    } else {
                        panelObj = createPanelAndView("ReasonCodes Add Or Remove ", "com.atachi.base.designer.reasonCodes.reasonCodes_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(reasonCodesNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadRolesViewModification(oControlEvent) {
                collapseOtherNodes(rolesNode);
                entityName 			= "Roles";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Roles Add Or Remove ", "com.atachi.base.designer.roles.roles_modification");
                setLayoutAddOrRemove(panelObj);
            }
          
        function loadRolesViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var rolesModel 				= new sap.ui.model.json.JSONModel();
            var viewData		 		= {};
            viewData.EntityName 		= "Roles";
            if (FILTER.Roles) 			{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Roles.ColumnName,
                    Value		: FILTER.Roles.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                RolesName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "RolesName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    rolesModel.setData({
                        rolesRows	: data
                    });
                    sap.ui.getCore().setModel(rolesModel, "rolesModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Roles Explore ", "com.atachi.base.designer.roles.roles_explore");
                        setLayoutExplore(panelObj);
                        rolesNode.expand();
                    } else {
                        panelObj = createPanelAndView("Roles Add Or Remove ", "com.atachi.base.designer.roles.roles_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error		: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(rolesNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadConfigurationViewModification(oControlEvent) {
                collapseOtherNodes(configurationNode);
                entityName 			= "Configuration";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Configuration Add Or Remove ", "com.atachi.base.designer.configuration.configuration_modification");
                setLayoutAddOrRemove(panelObj);
            }
           
        function loadConfigurationViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var configurationModel 		= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Configuration";
            if (FILTER.Configuration) 	{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Configuration.ColumnName,
                    Value		: FILTER.Configuration.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                ConfigurationName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "ConfigurationName",
                Desc		: false
            }];
            viewData.schemaName 				= schemaPackName;
            viewData.cdsName 					= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success: function(data) {
                    configurationModel.setData({
                        configurationRows: data
                    });
                    sap.ui.getCore().setModel(configurationModel, "configurationModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Configuration Explore ", "com.atachi.base.designer.configuration.configuration_explore");
                        setLayoutExplore(panelObj);
                        configurationNode.expand();
                    } else {
                        panelObj = createPanelAndView("Configuration Add Or Remove ", "com.atachi.base.designer.configuration.configuration_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(configurationNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadEquipmentViewModification(oControlEvent) {
                collapseOtherNodes(equipmentNode);
                entityName 			= "Equipment";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Equipment Add Or Remove ", "com.atachi.base.designer.equipment.equipment_modification");
                setLayoutAddOrRemove(panelObj);
            }
            
        function loadEquipmentViewExplore(oControlEvent) {
                objectKeyGlobal 		= oControlEvent.getSource().getText();
                var equipmentModel 		= new sap.ui.model.json.JSONModel();
                var viewData 			= {};
                viewData.EntityName 	= "Equipment";
                if (FILTER.Equipment) 	{
                    viewData.Condition 	= [{
                        ColumnName	: FILTER.Equipment.ColumnName,
                        Value		: FILTER.Equipment.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 	= {
                    EquipmentName	: true
                };
                viewData.OrderBy 		= [{
                    ColumnName	: "EquipmentName",
                    Desc		: false
                }];
                viewData.schemaName 	= schemaPackName;
                viewData.cdsName 		= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        equipmentModel.setData({
                            equipmentRows	: data
                        });
                        sap.ui.getCore().setModel(equipmentModel, "equipmentModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Equipment Explore ", "com.atachi.base.designer.equipment.equipment_explore");
                            setLayoutExplore(panelObj);
                            equipmentNode.expand();
                        } else {
                            panelObj = createPanelAndView("Equipment Add Or Remove ", "com.atachi.base.designer.equipment.equipment_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
                collapseOtherNodes(equipmentNode);
                setAndDisableEntity(objectKeyGlobal);
            }
           
        function loadEquipmentCategoryViewModification(oControlEvent) {
                collapseOtherNodes(equipmentCategoryNode);
                entityName 				= "EquipmentCategory";
                objectKeyGlobal 		= oControlEvent.getSource().getText();
                panelObj				= createPanelAndView("Equipment Category Add Or Remove ", "com.atachi.base.designer.equipmentCategory.equipmentCategory_modification");
                setLayoutAddOrRemove(panelObj);
            }
          
        function loadEquipmentCategoryViewExplore(oControlEvent) {
            objectKeyGlobal 				= oControlEvent.getSource().getText();
            var equipmentCategoryModel 		= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName 			= "EquipmentCategory";
            if (FILTER.EquipmentCategory) 	{
                viewData.Condition 			= [{
                    ColumnName		: FILTER.EquipmentCategory.ColumnName,
                    Value			: FILTER.EquipmentCategory.Value,
                    ConType			: "like"
                }];
            }
            viewData.Projection 			= {
                EquipmentCategoryName	: true
            };
            viewData.OrderBy 				= [{
                ColumnName	: "EquipmentCategoryName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    equipmentCategoryModel.setData({
                        equipmentCategoryRows: data
                    });
                    sap.ui.getCore().setModel(equipmentCategoryModel, "equipmentCategoryModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Equipment Category Explore ", "com.atachi.base.designer.equipmentCategory.equipmentCategory_explore");
                        setLayoutExplore(panelObj);
                        equipmentCategoryNode.expand();
                    } else {
                        panelObj = createPanelAndView("Equipment Category Add Or Remove ", "com.atachi.base.designer.equipmentCategory.equipmentCategory_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(equipmentCategoryNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadPrefixViewModification(oControlEvent) {
                collapseOtherNodes(prefixNode);
                entityName 			= "Prefix";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Prefix Add Or Remove ", "com.atachi.base.designer.prefix.prefix_modification");
                setLayoutAddOrRemove(panelObj);
            }
           
        function loadPrefixViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var prefixModel 			= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Prefix";
            if (FILTER.Prefix) 			{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Prefix.ColumnName,
                    Value		: FILTER.Prefix.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                PrefixName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "PrefixName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data){sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    prefixModel.setData({
                        prefixRows: data
                    });
                    sap.ui.getCore().setModel(prefixModel, "prefixModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Prefix Explore ", "com.atachi.base.designer.prefix.prefix_explore");
                        setLayoutExplore(panelObj);
                        prefixNode.expand();
                    } else {
                        panelObj = createPanelAndView("Prefix Add Or Remove ", "com.atachi.base.designer.prefix.prefix_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(prefixNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadEProcedureViewModification(oControlEvent) {
                collapseOtherNodes(eProcedureNode);
                entityName 			= "EProcedure";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("EProcedure Add Or Remove ", "com.atachi.base.designer.eProcedure.eProcedure_modification");
                setLayoutAddOrRemove(panelObj);
            }
          
        function loadEProcedureViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var eProcedureModel 		= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "EProcedure";
            if (FILTER.EProcedure) 		{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.EProcedure.ColumnName,
                    Value		: FILTER.EProcedure.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                EProcedureName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "EProcedureName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    eProcedureModel.setData({
                        eProcedureRows: data
                    });
                    sap.ui.getCore().setModel(eProcedureModel, "eProcedureModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("EProcedure Explore ", "com.atachi.base.designer.eProcedure.eProcedure_explore");
                        setLayoutExplore(panelObj);
                        eProcedureNode.expand();
                    } else {
                        panelObj = createPanelAndView("EProcedure Add Or Remove ", "com.atachi.base.designer.eProcedure.eProcedure_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(eProcedureNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadCertificationViewModification(oControlEvent) {
                collapseOtherNodes(certificationNode);
                entityName 			= "Certification";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Certification Add Or Remove ", "com.atachi.base.designer.certification.certification_modification");
                setLayoutAddOrRemove(panelObj);
            }
          
        function loadCertificationViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var certificationModel 		= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Certification";
            if (FILTER.Certification) 	{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Certification.ColumnName,
                    Value		: FILTER.Certification.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                CertificationName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "CertificationName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    certificationModel.setData({
                        certificationRows: data
                    });
                    sap.ui.getCore().setModel(certificationModel, "certificationModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Certification Explore ", "com.atachi.base.designer.certification.certification_explore");
                        setLayoutExplore(panelObj);
                        certificationNode.expand();
                    } else {
                        panelObj = createPanelAndView("Certification Add Or Remove ", "com.atachi.base.designer.certification.certification_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(certificationNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadFactoryViewModification(oControlEvent) {
                collapseOtherNodes(factoryNode);
                entityName = "Factory";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj = createPanelAndView("Factory Add Or Remove ", "com.atachi.base.designer.factory.factory_modification");
                setLayoutAddOrRemove(panelObj);
            }
          
        function loadFactoryViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var factoryModel 			= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Factory";
            if (FILTER.Factory) 		{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Factory.ColumnName,
                    Value		: FILTER.Factory.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection = {
                FactoryName	: true
            };
            viewData.OrderBy = [{
                ColumnName	: "FactoryName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    factoryModel.setData({
                        factoryRows	: data
                    });
                    sap.ui.getCore().setModel(factoryModel, "factoryModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj 		= createPanelAndView("Factory Explore ", "com.atachi.base.designer.factory.factory_explore");
                        setLayoutExplore(panelObj);
                        factoryNode.expand();
                    } else {
                        panelObj 		= createPanelAndView("Factory Add Or Remove ", "com.atachi.base.designer.factory.factory_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(factoryNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadEmailViewModification(oControlEvent) {
                collapseOtherNodes(emailNode);
                entityName 		= "Email";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj 		= createPanelAndView("Email Add Or Remove ", "com.atachi.base.designer.email.email_modification");
                setLayoutAddOrRemove(panelObj);
            }
           
        function loadEmailViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var emailModel 				= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName			= "Email";
            if (FILTER.Email) 			{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Email.ColumnName,
                    Value		: FILTER.Email.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                EmailName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "EmailName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success: function(data) {
                    emailModel.setData({
                        emailRows	: data
                    });
                    sap.ui.getCore().setModel(emailModel, "emailModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Email Explore ", "com.atachi.base.designer.email.email_explore");
                        setLayoutExplore(panelObj);
                        emailNode.expand();
                    } else {
                        panelObj = createPanelAndView("Email Add Or Remove ", "com.atachi.base.designer.email.email_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(emailNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadRuleViewModification(oControlEvent) {
                collapseOtherNodes(ruleNode);
                entityName 		= "Rule";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj 		= createPanelAndView("Rule Add Or Remove ", "com.atachi.base.designer.rule.rule_modification");
                setLayoutAddOrRemove(panelObj);
            }
           
        function loadRuleViewExplore(oControlEvent) {
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            var ruleModel 				= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Rule";
            if (FILTER.Rule) 			{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Rule.ColumnName,
                    Value		: FILTER.Rule.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                RuleName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "RuleName",
                Desc	: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    ruleModel.setData({
                        ruleRows	: data
                    });
                    sap.ui.getCore().setModel(ruleModel, "ruleModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Rule Explore ", "com.atachi.base.designer.rule.rule_explore");
                        setLayoutExplore(panelObj);
                        ruleNode.expand();
                    } else {
                        panelObj = createPanelAndView("Rule Add Or Remove ", "com.atachi.base.designer.rule.rule_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(ruleNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadCustomerViewModification(oControlEvent) {
                collapseOtherNodes(customerNode);
                entityName 			= "Customer";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Customer Add Or Remove ", "com.atachi.base.designer.customer.customer_modification");
                setLayoutAddOrRemove(panelObj);
            }
          
        function loadCustomerViewExplore(oControlEvent) {
            collapseOtherNodes(customerNode);
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var customerModel 			= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Customer";
            if (FILTER.Customer) 		{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Customer.ColumnName,
                    Value		: FILTER.Customer.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                CustomerName	: true   
            };
            viewData.OrderBy 			= [{
                ColumnName	: "CustomerName",
                Desc	: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    customerModel.setData({
                        customerRows: data
                    });
                    sap.ui.getCore().setModel(customerModel, "customerModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Customer Explore ", "com.atachi.base.designer.customer.customer_explore");
                        setLayoutExplore(panelObj);
                        customerNode.expand();
                    } else {
                        panelObj = createPanelAndView("Customer Add Or Remove ", "com.atachi.base.designer.customer.customer_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadFormulaViewModification(oControlEvent) {
                collapseOtherNodes(formulaNode);
                entityName 			= "Formula";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Formula Add Or Remove ", "com.atachi.base.designer.formula.formula_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadFormulaViewExplore(oControlEvent) {
                collapseOtherNodes(formulaNode);
                objectKeyGlobal 			= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var formulaModel 			= new sap.ui.model.json.JSONModel();
                var viewData 				= {};
                viewData.EntityName 		= "Formula";
                if (FILTER.Formula)		 	{
                    viewData.Condition 		= [{
                        ColumnName	: FILTER.Formula.ColumnName,
                        Value		: FILTER.Formula.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection			 = {
                    FormulaName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "FormulaName",
                    Desc		: false
                }];
                viewData.schemaName 				= schemaPackName;
                viewData.cdsName 					= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) { sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        formulaModel.setData({
                            formulaRows: data
                        });
                        sap.ui.getCore().setModel(formulaModel, "formulaModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Formula Explore ", "com.atachi.base.designer.formula.formula_explore");
                            setLayoutExplore(panelObj);
                            formulaNode.expand();
                        } else {
                            panelObj = createPanelAndView("Formula Add Or Remove ", "com.atachi.base.designer.formula.formula_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error		: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
         
        function loadManufacturerViewModification(oControlEvent) {
                collapseOtherNodes(manufacturerNode);
                entityName 			= "Manufacturer";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Manufacturer Add Or Remove ", "com.atachi.base.designer.manufacturer.manufacturer_modification");
                setLayoutAddOrRemove(panelObj);
            }
           
        function loadManufacturerViewExplore(oControlEvent) {
                collapseOtherNodes(manufacturerNode);
                objectKeyGlobal 		= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var manufacturerModel 		= new sap.ui.model.json.JSONModel();
                var viewData			 	= {};
                viewData.EntityName 		= "Manufacturer";
                if (FILTER.Manufacturer) 	{
                    viewData.Condition 		= [{
                        ColumnName	: FILTER.Manufacturer.ColumnName,
                        Value		: FILTER.Manufacturer.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 		= {
                    ManufacturerName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "ManufacturerName",
                    Desc		: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        manufacturerModel.setData({
                            manufacturerRows: data
                        });
                        sap.ui.getCore().setModel(manufacturerModel, "manufacturerModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Manufacturer Explore ", "com.atachi.base.designer.manufacturer.manufacturer_explore");
                            setLayoutExplore(panelObj);
                            manufacturerNode.expand();
                        } else {
                            panelObj = createPanelAndView("Manufacturer Add Or Remove ", "com.atachi.base.designer.manufacturer.manufacturer_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
           
        function loadSupplierViewModification(oControlEvent) {
        	
        		console.log('loadSupplierViewModification 1:');
                collapseOtherNodes(supplierNode);
                console.log('loadSupplierViewModification 2:');
                entityName 			= "Supplier";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Supplier Add Or Remove ", "com.atachi.base.designer.supplier.supplier_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadSupplierViewExplore(oControlEvent) {
        	console.log('loadSupplierViewExplore 1:');
                collapseOtherNodes(supplierNode);
                console.log('loadSupplierViewExplore 2:');
                objectKeyGlobal 			= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                console.log('loadSupplierViewExplore 3:');
                var supplierModel 			= new sap.ui.model.json.JSONModel();
                var viewData 				= {};
                viewData.EntityName 		= "Supplier";
                if (FILTER.Supplier) 		{
                    viewData.Condition 		= [{
                        ColumnName	: FILTER.Supplier.ColumnName,
                        Value		: FILTER.Supplier.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 		= {
                    SupplierName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "SupplierName",
                    Desc		: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                console.log('loadSupplierViewExplore 4:');
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        supplierModel.setData({
                            supplierRows: data
                        });
                        sap.ui.getCore().setModel(supplierModel, "supplierModel");
                        if (data != null && data.length > 0) {
                        	console.log('loadSupplierViewExplore 5');
                            createAuditPanel();
                            console.log('loadSupplierViewExplore 6');
                            panelObj = createPanelAndView("Supplier Explore ", "com.atachi.base.designer.supplier.supplier_explore");
                            console.log('loadSupplierViewExplore 7');
                            setLayoutExplore(panelObj);
                            console.log('loadSupplierViewExplore 8');
                            supplierNode.expand();
                            console.log('loadSupplierViewExplore 9');
                        } else {
                        	console.log('loadSupplierViewExplore 10');
                            panelObj = createPanelAndView("Supplier Add Or Remove ", "com.atachi.base.designer.supplier.supplier_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
          
        function loadTransporterViewModification(oControlEvent) {
                collapseOtherNodes(transporterNode);
                entityName 			= "Transporter";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Transporter Add Or Remove ", "com.atachi.base.designer.transporter.transporter_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadTransporterViewExplore(oControlEvent) {
                collapseOtherNodes(transporterNode);
                objectKeyGlobal 			= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var transporterModel 		= new sap.ui.model.json.JSONModel();
                var viewData 				= {};
                viewData.EntityName 		= "Transporter";
                if (FILTER.Transporter) 	{
                    viewData.Condition 		= [{
                        ColumnName	: FILTER.Transporter.ColumnName,
                        Value		: FILTER.Transporter.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 		= {
                    TransporterName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "TransporterName",
                    Desc		: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) { sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        transporterModel.setData({
                            transporterRows: data
                        });
                        sap.ui.getCore().setModel(transporterModel, "transporterModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Transporter Explore ", "com.atachi.base.designer.transporter.transporter_explore");
                            setLayoutExplore(panelObj);
                            transporterNode.expand();
                        } else {
                            panelObj = createPanelAndView("Transporter Add Or Remove ", "com.atachi.base.designer.transporter.transporter_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
           
        function loadOperationViewModification(oControlEvent) {
                collapseOtherNodes(operationNode);
                entityName 			= "Operation";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Operation Add Or Remove ", "com.atachi.base.designer.operation.operation_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadOperationViewExplore(oControlEvent) {
            collapseOtherNodes(operationNode);
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var operationModel 			= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Operation";
            if (FILTER.Operation) 		{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Operation.ColumnName,
                    Value		: FILTER.Operation.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                OperationName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "OperationName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				:"/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    operationModel.setData({
                        operationRows	: data
                    });
                    sap.ui.getCore().setModel(operationModel, "operationModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Operation Explore ", "com.atachi.base.designer.operation.operation_explore");
                        setLayoutExplore(panelObj);
                        operationNode.expand();
                    } else {
                        panelObj = createPanelAndView("Operation Add Or Remove ", "com.atachi.base.designer.operation.operation_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadIndustryViewModification(oControlEvent) {
                collapseOtherNodes(industryNode);
                entityName 			= "Industry";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Industry Add Or Remove ", "com.atachi.base.designer.industry.industry_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadIndustryViewExplore(oControlEvent) {
            collapseOtherNodes(industryNode);
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var industryModel 			= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Industry";
            if (FILTER.Industry) 		{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Industry.ColumnName,
                    Value		: FILTER.Industry.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection			 = {
                IndustryName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "IndustryName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    industryModel.setData({
                        industryRows	: data
                    });
                    sap.ui.getCore().setModel(industryModel, "industryModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Industry Explore ", "com.atachi.base.designer.industry.industry_explore");
                        createAuditPanel();
                        setLayoutExplore(panelObj);
                        industryNode.expand();
                       
                    } else {
                        panelObj = createPanelAndView("Industry Add Or Remove ", "com.atachi.base.designer.industry.industry_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadLabelViewModification(oControlEvent) {
                collapseOtherNodes(labelNode);
                entityName = "Label";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj = createPanelAndView("Label Add Or Remove ", "com.atachi.base.designer.label.label_modification");
                setLayoutAddOrRemove(panelObj);
            }
            
        function loadLabelViewExplore(oControlEvent) {
            collapseOtherNodes(labelNode);
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var labelModel 				= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Label";
            if (FILTER.Label) 			{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Label.ColumnName,
                    Value		: FILTER.Label.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                LabelName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "LabelName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) { sap.ui.core.BusyIndicator.hide();},
                success: function(data) {
                    labelModel.setData({
                        labelRows	: data
                    });
                    sap.ui.getCore().setModel(labelModel, "labelModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Label Explore ", "com.atachi.base.designer.label.label_explore");
                        setLayoutExplore(panelObj);
                        labelNode.expand();
                    } else {
                        panelObj = createPanelAndView("Label Add Or Remove ", "com.atachi.base.designer.label.label_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadCheckListViewModification(oControlEvent) {
                collapseOtherNodes(checkListNode);
                entityName			= "CheckList";
                objectKeyGlobal		= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("CheckList Add Or Remove ", "com.atachi.base.designer.checkList.checkList_modification");
                setLayoutAddOrRemove(panelObj);
            }
       
        function loadCheckListViewExplore(oControlEvent) {
            collapseOtherNodes(checkListNode);
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var checkListModel 			= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "CheckList";
            if (FILTER.CheckList) 		{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.CheckList.ColumnName,
                    Value		: FILTER.CheckList.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                CheckListName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "CheckListName",
                Desc	: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    checkListModel.setData({
                        checkListRows: data
                    });
                    sap.ui.getCore().setModel(checkListModel, "checkListModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("CheckList Explore ", "com.atachi.base.designer.checkList.checkList_explore");
                        setLayoutExplore(panelObj);
                        checkListNode.expand();
                    } else {
                        panelObj = createPanelAndView("CheckList Add Or Remove ", "com.atachi.base.designer.checkList.checkList_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadDcsViewModification(oControlEvent) {
                collapseOtherNodes(dcsNode);
                entityName 			= "DataCollectionSet";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj			= createPanelAndView("DataCollectionSet Add Or Remove ", "com.atachi.base.designer.dcs.dcs_modification");
                setLayoutAddOrRemove(panelObj);
            }
            
        function loadDcsViewExplore(oControlEvent) {
            collapseOtherNodes(dcsNode);
            objectKeyGlobal 				= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var dcsModel 					= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName 			= "DataCollectionSet";
            if (FILTER.DataCollectionSet) 	{
                viewData.Condition 			= [{
                    ColumnName	: FILTER.DataCollectionSet.ColumnName,
                    Value		: FILTER.DataCollectionSet.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 			= {
                DcsName	: true
            };
            viewData.OrderBy = [{
                ColumnName	: "DcsName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    dcsModel.setData({
                        dcsRows: data
                    });
                    sap.ui.getCore().setModel(dcsModel, "dcsModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("DataCollectionSet Explore ", "com.atachi.base.designer.dcs.dcs_explore");
                        setLayoutExplore(panelObj);
                        dcsNode.expand();
                    } else {
                        panelObj = createPanelAndView("DataCollectionSet Add Or Remove ", "com.atachi.base.designer.dcs.dcs_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadPdsViewModification(oControlEvent) {
                collapseOtherNodes(pdsNode);
                entityName 				= "ProcessDataSet";
                objectKeyGlobal 		= oControlEvent.getSource().getText();
                panelObj 				= createPanelAndView("ProcessDataSet Add Or Remove ", "com.atachi.base.designer.pds.pds_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadPdsViewExplore(oControlEvent) {
            collapseOtherNodes(pdsNode);
            objectKeyGlobal 				= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var pdsModel 					= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName			 	= "ProcessDataSet";
            if (FILTER.ProcessDataSet) 		{
                viewData.Condition			 = [{
                    ColumnName	: FILTER.ProcessDataSet.ColumnName,
                    Value		: FILTER.ProcessDataSet.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 			= {
                PdsName	: true
            };
            viewData.OrderBy 				= [{
                ColumnName	: "PdsName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type				: "POST",
                url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    pdsModel.setData({
                        pdsRows: data
                    });
                    sap.ui.getCore().setModel(pdsModel, "pdsModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("ProcessDataSet Explore ", "com.atachi.base.designer.pds.pds_explore");
                        setLayoutExplore(panelObj);
                        pdsNode.expand();
                    } else {
                        panelObj = createPanelAndView("ProcessDataSet Add Or Remove ", "com.atachi.base.designer.pds.pds_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadYcrViewModification(oControlEvent) {
                collapseOtherNodes(ycrNode);
                entityName = "YCR";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj = createPanelAndView("YCR Add Or Remove ", "com.atachi.base.designer.ycr.ycr_modification");
                setLayoutAddOrRemove(panelObj);
            } 
        function loadYcrViewExplore(oControlEvent) {
            collapseOtherNodes(ycrNode);
            objectKeyGlobal 				= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var ycrModel 					= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName 			= "YCR";
            if (FILTER.YCR) 				{
                viewData.Condition 			= [{
                    ColumnName	: FILTER.YCR.ColumnName,
                    Value		: FILTER.YCR.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 			= {
                YcrName	: true
            };
            viewData.OrderBy 				= [{
                ColumnName	: "YcrName",
                Desc	: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type				: "POST",
                url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    ycrModel.setData({
                        ycrRows : data
                    });
                    sap.ui.getCore().setModel(ycrModel, "ycrModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("YCR Explore ", "com.atachi.base.designer.ycr.ycr_explore");
                        setLayoutExplore(panelObj);
                        ycrNode.expand();
                    } else {
                        panelObj = createPanelAndView("YCR Add Or Remove ", "com.atachi.base.designer.ycr.ycr_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadLccViewModification(oControlEvent) {
                collapseOtherNodes(lccNode);
                entityName 			= "LineClearanceCheck";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("LineClearanceCheck Add Or Remove ", "com.atachi.base.designer.lcc.lcc_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadLccViewExplore(oControlEvent) {
            collapseOtherNodes(lccNode);
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var lccModel 				= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "LineClearanceCheck";
            if (FILTER.LineClearanceCheck) {
                viewData.Condition 		= [{
                    ColumnName	: FILTER.LineClearanceCheck.ColumnName,
                    Value		: FILTER.LineClearanceCheck.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                LccName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "LccName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type				: "POST",
                url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    lccModel.setData({
                        lccRows		: data
                    });
                    sap.ui.getCore().setModel(lccModel, "lccModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("LineClearanceCheck Explore ", "com.atachi.base.designer.lcc.lcc_explore");
                        setLayoutExplore(panelObj);
                        lccNode.expand();
                    } else {
                        panelObj = createPanelAndView("LineClearanceCheck Add Or Remove ", "com.atachi.base.designer.lcc.lcc_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadWorkflowViewModification(oControlEvent) {
                collapseOtherNodes(workflowNode);
                entityName 		= "Workflow";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj 		= createPanelAndView("Workflow Add Or Remove ", "com.atachi.base.designer.workflow.workflow_modification");
                setLayoutAddOrRemove(panelObj);
            }
            
        function loadWorkflowViewExplore(oControlEvent) {
            collapseOtherNodes(workflowNode);
            objectKeyGlobal 				= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var workflowModel 				= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName 			= "Workflow";
            if (FILTER.Workflow) 			{
                viewData.Condition 			= [{
                    ColumnName	: FILTER.Workflow.ColumnName,
                    Value		: FILTER.Workflow.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 			= {
                WorkflowName	: true
            };
            viewData.OrderBy 				= [{
                ColumnName	: "WorkflowName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type				: "POST",
                url					:  "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    workflowModel.setData({
                        workflowRows: data
                    });
                    sap.ui.getCore().setModel(workflowModel, "workflowModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Workflow Explore ", "com.atachi.base.designer.workflow.workflow_explore");
                        setLayoutExplore(panelObj);
                        workflowNode.expand();
                    } else {
                        panelObj = createPanelAndView("Workflow Add Or Remove ", "com.atachi.base.designer.workflow.workflow_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadGroupViewModification(oControlEvent) {
                collapseOtherNodes(groupNode);
                entityName 			= "Groups";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Group Add Or Remove ", "com.atachi.base.designer.groups.group_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadGroupViewExplore(oControlEvent) {
            collapseOtherNodes(groupNode);
            objectKeyGlobal 				= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var groupModel 					= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName 			= "Groups";
            if (FILTER.Groups) 				{
                viewData.Condition 			= [{
                    ColumnName	: FILTER.Groups.ColumnName,
                    Value		: FILTER.Groups.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 			= {
                GroupName	: true
            };
            viewData.OrderBy 				= [{
                ColumnName	: "GroupName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type				: "POST",
                url					:  "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    groupModel.setData({
                        groupRows	: data
                    });
                    sap.ui.getCore().setModel(groupModel, "groupModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Group Explore ", "com.atachi.base.designer.groups.group_explore");
                        setLayoutExplore(panelObj);
                        groupNode.expand();
                    } else {
                        panelObj = createPanelAndView("Group Add Or Remove ", "com.atachi.base.designer.groups.group_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadWorkInsViewModification(oControlEvent) {
                collapseOtherNodes(workInsNode);
                entityName 				= "WorkInstruction";
                objectKeyGlobal 		= oControlEvent.getSource().getText();
                panelObj 				= createPanelAndView("Work Instructions Add Or Remove ", "com.atachi.base.designer.work_instructions.workIns_modification");
                setLayoutAddOrRemove(panelObj);
            }
           
        function loadWorkInsViewExplore(oControlEvent) {
                collapseOtherNodes(workInsNode);
                objectKeyGlobal 							= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var workInsModel 							= new sap.ui.model.json.JSONModel();
                var viewData 								= {};
                viewData.EntityName 						= "WorkInstruction";
                if (FILTER.WorkInstruction) 				{
                    viewData.Condition 						= [{
                        ColumnName	: FILTER.WorkInstruction.ColumnName,
                        Value		: FILTER.WorkInstruction.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 						= {
                    WorkInstructionName	: true
                };
                viewData.OrderBy 							= [{
                    ColumnName	: "WorkInstructionName",
                    Desc		: false
                }];
                viewData.schemaName 						= schemaPackName;
                viewData.cdsName 							= cdsName;
                $.ajax({
                    type				: "POST",
                    url					:  "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType			: "application/json",
                    data				: JSON.stringify(viewData),
                    dataType			: "json",
                    beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success				: function(data) {
                        workInsModel.setData({
                            workInsRows: data
                        });
                        sap.ui.getCore().setModel(workInsModel, "workInsModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Work Instructions Explore ", "com.atachi.base.designer.work_instructions.workIns_explore");
                            setLayoutExplore(panelObj);
                            workInsNode.expand();
                        } else {
                            panelObj = createPanelAndView("Work Instructions Add Or Remove ", "com.atachi.base.designer.work_instructions.workIns_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
        function loadBomViewExplore(oControlEvent) {
            collapseOtherNodes(bomNode);
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var bomModel 				= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Bom";
            if (FILTER.Bom) 			{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Bom.ColumnName,
                    Value		: FILTER.Bom.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                BomName		: true,
                BomRevision	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "BomName",
                Desc	: false
            }];
            viewData.Limit 				= 100;
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type				: "POST",
                url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    var modifiedBom = getEntityKey(data);
                    bomModel.setData({
                        bomRows: modifiedBom
                    });
                    sap.ui.getCore().setModel(bomModel, "bomModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Bom Explore ", "com.atachi.base.designer.bom.bom_explore");
                        setLayoutExplore(panelObj);
                        bomNode.expand();
                    } else {
                        panelObj = createPanelAndView("Bom Add Or Remove ", "com.atachi.base.designer.bom.bom_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                }
            });
        }

        function loadPbomViewExplore(oControlEvent) {
            collapseOtherNodes(pbomNode);
            objectKeyGlobal 				= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var pbomModel 					= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName 			= "Pbom";
            if (FILTER.Pbom) 				{
                viewData.Condition 			= [{
                    ColumnName	: FILTER.Pbom.ColumnName,
                    Value		: FILTER.Pbom.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 			= {
                PbomName		: true,
                PbomRevision	: true
            };
            viewData.OrderBy 				= [{
                ColumnName	: "PbomName",
                Desc		: false
            }];
            viewData.Limit 					= 100;
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type				: "POST",
                url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    var modifiedPbom = getBomEntityKey(data);
                    pbomModel.setData({
                        pbomRows: modifiedPbom
                    });
                    sap.ui.getCore().setModel(pbomModel, "pbomModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Pbom Explore ", "com.atachi.base.designer.pbom.pbom_explore");
                        setLayoutExplore(panelObj);
                        pbomNode.expand();
                    } else {
                        panelObj = createPanelAndView("Pbom Add Or Remove ", "com.atachi.base.designer.pbom.pbom_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                }
            });
        }

        function getEntityKey(data) {
            var resultArray = [];
            var result = "";
            for (var index = 0; index < data.length; index++) {
                result = "";
                for (var key in data[index]) {
                    if (result === "") result = result + data[index][key];
                    else result = result + "__" + data[index][key];
                }
                resultArray[index] = {
                    BomId: result
                };
            }
            return resultArray;
        }

        function getBomEntityKey(data) {
            var resultArray = [];
            var result = "";
            for (var index = 0; index < data.length; index++) {
                result = "";
                for (var key in data[index]) {
                    if (result === "") result = result + data[index][key];
                    else result = result + "__" + data[index][key];
                }
                resultArray[index] = {
                    PbomId: result
                };
            }
            return resultArray;
        }

        function loadBomViewModification(oControlEvent) {
            collapseOtherNodes(bomNode);
            entityName 				= "Bom";
            objectKeyGlobal 		= oControlEvent.getSource().getText();
            panelObj 				= createPanelAndView("Bom Add Or Remove ", "com.atachi.base.designer.bom.bom_modification");
            setLayoutAddOrRemove(panelObj);
        }

        function loadBomItemViewModification(oControlEvent) {
            collapseOtherNodes(bomItemNode);
            entityName 				= "BomItem";
            objectKeyGlobal 		= oControlEvent.getSource().getText();
            panelObj 				= createPanelAndView("Bom Items Add Or Remove ", "com.atachi.base.designer.bomitem.bomitem_modification");
            setLayoutAddOrRemove(panelObj);
        }

        function loadPbomViewModification(oControlEvent) {
                collapseOtherNodes(pbomNode);
                entityName 				= "Pbom";
                objectKeyGlobal 		= oControlEvent.getSource().getText();
                panelObj 				= createPanelAndView("Pbom Add Or Remove ", "com.atachi.base.designer.pbom.pbom_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadBomItemViewExplore(oControlEvent) {
            collapseOtherNodes(bomItemNode);
            objectKeyGlobal 				= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var bomItemModel 				= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName 			= "BomItem";
            if (FILTER.BomItem) 			{
                viewData.Condition 			= [{
                    ColumnName	: FILTER.BomItem.ColumnName,
                    Value		: FILTER.BomItem.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 			= {
                BomItemName	: true
            };
            viewData.OrderBy	 			= [{
                ColumnName	: "BomItemName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type				: "POST",
                url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    bomItemModel.setData({
                        bomItemRows	: data
                    });
                    sap.ui.getCore().setModel(bomItemModel, "bomItemModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Bom Items Explore ", "com.atachi.base.designer.bomitem.bomitem_explore");
                        setLayoutExplore(panelObj);
                        bomItemNode.expand();
                    } else {
                        panelObj = createPanelAndView("Bom Items Add Or Remove ", "com.atachi.base.designer.bomitem.bomitem_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadPbomItemViewExplore(oControlEvent) {
            collapseOtherNodes(pbomItemNode);
            objectKeyGlobal 				= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var pbomItemModel 				= new sap.ui.model.json.JSONModel();
            var viewData			 		= {};
            viewData.EntityName 			= "PbomItem";
            if (FILTER.PbomItem) 			{
                viewData.Condition 			= [{
                    ColumnName	: FILTER.PbomItem.ColumnName,
                    Value		: FILTER.PbomItem.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 			= {
                PbomItemName	: true
            };
            viewData.OrderBy 				= [{
                ColumnName	: "PbomItemName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    pbomItemModel.setData({
                        pbomItemRows: data
                    });
                    sap.ui.getCore().setModel(pbomItemModel, "pbomItemModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Pbom Items Explore ", "com.atachi.base.designer.pbomitem.pbomitem_explore");
                        setLayoutExplore(panelObj);
                        pbomItemNode.expand();
                    } else {
                        panelObj = createPanelAndView("Pbom Items Add Or Remove ", "com.atachi.base.designer.pbomitem.pbomitem_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadPbomItemViewModification(oControlEvent) {
            collapseOtherNodes(pbomItemNode);
            entityName 		= "PbomItem";
            objectKeyGlobal = oControlEvent.getSource().getText();
            panelObj 		= createPanelAndView("Pbom Items Add Or Remove ", "com.atachi.base.designer.pbomitem.pbomitem_modification");
            setLayoutAddOrRemove(panelObj);
        }

        function loadBmrViewModification(oControlEvent) {
                collapseOtherNodes(bmrNode);
                entityName 			= "Bmr";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Bmr Add Or Remove ", "com.atachi.base.designer.bmr.bmr_modification");
                setLayoutAddOrRemove(panelObj);
            } 
        function loadBmrViewExplore(oControlEvent) {
            collapseOtherNodes(bmrNode);
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var bmrModel 				= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "Bmr";
            if (FILTER.Bmr) {
                viewData.Condition 		= [{
                    ColumnName	: FILTER.Bmr.ColumnName,
                    Value		: FILTER.Bmr.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                BmrName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "BmrName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    bmrModel.setData({
                        bmrRows: data
                    });
                    sap.ui.getCore().setModel(bmrModel, "bmrModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Bmr Explore ", "com.atachi.base.designer.bmr.bmr_explore");
                        setLayoutExplore(panelObj);
                        bmrNode.expand();
                    } else {
                        panelObj = createPanelAndView("Bmr Add Or Remove ", "com.atachi.base.designer.bmr.bmr_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadBmrItemViewModification(oControlEvent) {
                collapseOtherNodes(bmritemNode);
                entityName 			= "BmrItem";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("BmrItem Add Or Remove ", "com.atachi.base.designer.bmritem.bmritem_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadBmrItemViewExplore(oControlEvent) {
            collapseOtherNodes(bmritemNode);
            objectKeyGlobal 			= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var bmritemModel 			= new sap.ui.model.json.JSONModel();
            var viewData 				= {};
            viewData.EntityName 		= "BmrItem";
            if (FILTER.BmrItem) 		{
                viewData.Condition 		= [{
                    ColumnName	: FILTER.BmrItem.ColumnName,
                    Value		: FILTER.BmrItem.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 		= {
                BmrItemName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "BmrItemName",
                Desc	: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            $.ajax({
                type				: "POST",
                url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    bmritemModel.setData({
                        bmritemRows: data
                    });
                    sap.ui.getCore().setModel(bmritemModel, "bmritemModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Bmr Item Explore ", "com.atachi.base.designer.bmritem.bmritem_explore");
                        setLayoutExplore(panelObj);
                        bmritemNode.expand();
                    } else {
                        panelObj = createPanelAndView("Bmr Item Add Or Remove ", "com.atachi.base.designer.bmritem.bmritem_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadPackingMaterialViewModification(oControlEvent) {
            collapseOtherNodes(packingMaterialNode);
            entityName 			= "PackingMaterial";
            objectKeyGlobal 	= oControlEvent.getSource().getText();
            panelObj 			= createPanelAndView("PackingMaterial Add Or Remove ", "com.atachi.base.designer.packingmaterial.packingMaterial_modification");
            setLayoutAddOrRemove(panelObj);
        }

        function loadPackingMaterialViewExplore(oControlEvent) {
            collapseOtherNodes(packingMaterialNode);
            objectKeyGlobal 					= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var packingMaterialModel 			= new sap.ui.model.json.JSONModel();
            var viewData 						= {};
            viewData.EntityName 				= "PackingMaterial";
            if (FILTER.PackingMaterial) 		{
                viewData.Condition 				= [{
                    ColumnName	: FILTER.PackingMaterial.ColumnName,
                    Value		: FILTER.PackingMaterial.Value,
                    ConType		: "like"
                }];
            }
            viewData.Projection 				= {
                PackingMaterialName	: true
            };
            viewData.OrderBy 					= [{
                ColumnName	: "PackingMaterialName",
                Desc		: false
            }];
            viewData.schemaName 				= schemaPackName;
            viewData.cdsName 					= cdsName;
            $.ajax({
                type				: "POST",
                url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType			: "application/json",
                data				: JSON.stringify(viewData),
                dataType			: "json",
                beforeSend			: function(data) { sap.ui.core.BusyIndicator.show(0);},
                complete: function(data) {sap.ui.core.BusyIndicator.hide();},
                success				: function(data) {
                    packingMaterialModel.setData({
                        packingMaterialRows: data
                    });
                    sap.ui.getCore().setModel(packingMaterialModel, "packingMaterialModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Packing Material Explore ", "com.atachi.base.designer.packingmaterial.packingMaterial_explore");
                        setLayoutExplore(panelObj);
                        packingMaterialNode.expand();
                    } else {
                        panelObj = createPanelAndView("Packing Material Add Or Remove ", "com.atachi.base.designer.packingmaterial.packingMaterial_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function createPanelAndView(panelDesc, viewName) {
            var panel = new sap.ui.commons.Panel();
            panel.setTitle(new sap.ui.core.Title({
                text	: panelDesc
            }));
            var view = sap.ui.view({
                viewName	: viewName,
                type		: sap.ui.core.mvc.ViewType.JS
            });
            panel.removeAllContent();
            panel.addContent(view);
            return panel;
        }

        function loadPartsViewModification(oControlEvent) {
                collapseOtherNodes(partNode);
                entityName 			= "Part";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Part Add Or Remove ", "com.atachi.base.designer.part.part_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadPartsViewExplore(oControlEvent) {
                collapseOtherNodes(partNode);
                objectKeyGlobal 				= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var partModel 					= new sap.ui.model.json.JSONModel();
                setLayoutExplore(panelObj);
                var viewData 					= {};
                viewData.EntityName			 	= "Part";
                if (FILTER.Part) {
                    viewData.Condition 			= [{
                        ColumnName	: FILTER.Part.ColumnName,
                        Value		: FILTER.Part.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 			= {
                    PartName		: true,
                    PartRevision	: true
                };
                viewData.OrderBy 				= [{
                    ColumnName	: "PartName",
                    Desc		: false
                }];
                viewData.Limit 					= 100;
                viewData.schemaName 			= schemaPackName;
                viewData.cdsName 				= cdsName;
                $.ajax({
                    type				: "POST",
                    url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType			: "application/json",
                    data				: JSON.stringify(viewData),
                    dataType			: "json",
                    beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success				: function(data) {
                        var modifiedPart = getPartEntityKey(data);
                        partModel.setData({
                            partRows: modifiedPart
                        });
                        sap.ui.getCore().setModel(partModel, "partModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Part Explore ", "com.atachi.base.designer.part.part_explore");
                            setLayoutExplore(panelObj);
                            partNode.expand();
                        } else {
                            panelObj = createPanelAndView("Part Add Or Remove ", "com.atachi.base.designer.part.part_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
        function loadProjectViewExplore(oControlEvent) {
                collapseOtherNodes(ProjectNode);
                objectKeyGlobal 				= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var ProjectModel				= new sap.ui.model.json.JSONModel();
                var viewData 					= {};
                viewData.EntityName 			= "Project";
                if (FILTER.Project) 			{
                    viewData.Condition 			= [{
                        ColumnName	: FILTER.Project.ColumnName,
                        Value		: FILTER.Project.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 			= {
                    ProjectName	: true
                };
                viewData.OrderBy 				= [{
                    ColumnName	: "ProjectName",
                    Desc		: false
                }];
                viewData.schemaName 			= schemaPackName;
                viewData.cdsName 				= cdsName;
                $.ajax({
                    type				: "POST",
                    url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType			: "application/json",
                    data				: JSON.stringify(viewData),
                    dataType			: "json",
                    beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success				: function(data) {
                        ProjectModel.setData({
                            ProjectRows	: data
                        });
                        sap.ui.getCore().setModel(ProjectModel, "ProjectModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Project Item Explore ", "com.atachi.base.designer.Project.Project_explore");
                            setLayoutExplore(panelObj);
                            ProjectNode.expand();
                        } else {
                            panelObj = createPanelAndView("Project Item Add Or Remove ", "com.atachi.base.designer.Project.Project_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
        function loadProjectViewModification(oControlEvent) {
                collapseOtherNodes(ProjectNode);
                entityName 			= "Project";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Project Add Or Remove ", "com.atachi.base.designer.Project.Project_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadTaskViewModification(oControlEvent) {
                collapseOtherNodes(TaskNode);
                entityName 			= "Task";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                var ParentName 		= oControlEvent.getSource().getText();
                loadTaskViewExplore1(ParentName);
                panelObj = createPanelAndView("Task Add Or Remove ", "com.atachi.base.designer.Task.Task_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadTaskViewExplore(oControlEvent) {
            collapseOtherNodes(TaskNode);
            objectKeyGlobal 		= oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var TaskModel 					= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName 			= "Task";
            viewData.Condition 				= [{
                ColumnName	: "Type",
                Value		: "Parent",
            }];
            viewData.Projection 			= {
                TaskName	: true
            };
            viewData.OrderBy 				= [{
                ColumnName	: "TaskName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data1) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data1) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data1) {
                    TaskModel.setData({
                        TaskRows	: data1
                    });
                    sap.ui.getCore().setModel(TaskModel, "TaskModel");
                    if (data1 != null && data1.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("Task Item Explore ", "com.atachi.base.designer.Task.Task_explore");
                        setLayoutExplore(panelObj);
                        TaskNode.removeAllNodes();
                        for (var index = 0; index < data1.length; index++) {
                            parenttaskarray[parenttaskarray.length] = data1[index].TaskName;
                            parenttaskarray[index] = new sap.ui.commons.TreeNode({
                                text: data1[index].TaskName,
                                expanded: true,
                                selected: loadTaskViewModification
                            });
                            TaskNode.addNode(parenttaskarray[index]);
                        }
                        TaskNode.expand();
                    } else {
                        panelObj = createPanelAndView("Task Item Add Or Remove ", "com.atachi.base.designer.Task.Task_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseTex.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadTaskViewExplore1(ParentName) {
            var TaskModel1 					= new sap.ui.model.json.JSONModel();
            var viewData 					= {};
            viewData.EntityName 			= "Task";
            viewData.Condition 				= [{
                ColumnName	: "Parent",
                Value		: ParentName,
            }, {
                ColumnName	: "Type",
                Value		: "Sub",
            }];
            viewData.Projection 			= {
                TaskName	: true
            };
            viewData.OrderBy 				= [{
                ColumnName	: "TaskName",
                Desc		: false
            }];
            viewData.schemaName 			= schemaPackName;
            viewData.cdsName 				= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    TaskModel1.setData({
                        TaskRows	: data
                    });
                    sap.ui.getCore().setModel(TaskModel1, "TaskModel1");
                    if (data != null && data.length > 0) {
                        console.log("Parent Task array.......", parenttaskarray);
                        for (var index1 = 0; index1 < parenttaskarray.length; index1++) {
                            if (ParentName == parenttaskarray[index1].mProperties.text) {
                                parenttaskarray[index1].removeAllNodes();
                                for (var index = 0; index < data.length; index++) {
                                    data[index].TaskName = new sap.ui.commons.TreeNode({
                                        text: data[index].TaskName,
                                        expanded: true,
                                        selected: loadTaskViewModification1
                                    });
                                    console.log(parenttaskarray[index1]);
                                    parenttaskarray[index1].addNode(data[index].TaskName);
                                }
                                parenttaskarray[index1].expand();
                            }
                        }
                    } else {
                        panelObj = createPanelAndView("Task Item Add Or Remove ", "com.atachi.base.designer.Task.Task_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadTaskViewModification1(oControlEvent) {
            collapseOtherNodes(TaskNode);
            entityName 		= "Task";
            objectKeyGlobal = oControlEvent.getSource().getText();
            panelObj 		= createPanelAndView("Task Add Or Remove ", "com.atachi.base.designer.Task.Task_modification");
            setLayoutAddOrRemove(panelObj);
        }

        function getPartEntityKey(data) {
            var resultArray = [];
            var result = "";
            for (var index = 0; index < data.length; index++) {
                result = "";
                for (var key in data[index]) {
                    if (result === "") result = result + data[index][key];
                    else result = result + "__" + data[index][key];
                }
                resultArray[index] = {
                    PartId: result
                };
            }
            return resultArray;
        }

        function loadPrivilegesViewModification(oControlEvent) {
                collapseOtherNodes(privilegesNode);
                entityName 			= "Privileges";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("Privilege Add Or Remove ", "com.atachi.base.designer.privileges.privileges_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadPrivilegesViewExplore(oControlEvent) {
                collapseOtherNodes(privilegesNode);
                objectKeyGlobal 				= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var privilegesModel 			= new sap.ui.model.json.JSONModel();
                setLayoutExplore(panelObj);
                var viewData 					= {};
                viewData.EntityName 			= "Privileges";
                if (FILTER.Privileges) 			{
                    viewData.Condition 			= [{
                        ColumnName	: FILTER.Privileges.ColumnName,
                        Value		: FILTER.Privileges.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 			= {
                    PrivilegesName	: true
                };
                viewData.OrderBy 				= [{
                    ColumnName	: "PrivilegesName",
                    Desc		: false
                }];
                viewData.schemaName 				= schemaPackName;
                viewData.cdsName 					= cdsName;
                $.ajax({
                    type: "POST",
                    url:       "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        privilegesModel.setData({
                            privilegesRows: data
                        });
                        sap.ui.getCore().setModel(privilegesModel, "privilegesModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Privilege Explore ", "com.atachi.base.designer.privileges.privileges_explore");
                            setLayoutExplore(panelObj);
                        } else {
                            panelObj = createPanelAndView("Privilege Add Or Remove ", "com.atachi.base.designer.privileges.privileges_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    }
                });
            }
        function loadAppUserExplore(oControlEvent) {
                collapseOtherNodes(appUserNode);
                objectKeyGlobal 				= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var appUserModel 				= new sap.ui.model.json.JSONModel();
                var viewData 					= {};
                viewData.EntityName 			= "ApplicationUser";
                if (FILTER.ApplicationUser) {
                    viewData.Condition 			= [{
                        ColumnName	: FILTER.ApplicationUser.ColumnName,
                        Value		: FILTER.ApplicationUser.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 			= {
                    UserId	: true
                };
                viewData.OrderBy 				= [{
                    ColumnName	: "UserId",
                    Desc		: false
                }];
                viewData.schemaName 			= schemaPackName;
                viewData.cdsName 				= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    success			: function(data) {
                        appUserModel.setData({
                            appUserRows: data
                        });
                        sap.ui.getCore().setModel(appUserModel, "appUserModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Application User Explore ", "com.atachi.base.designer.appuser.appuser_explore");
                            setLayoutExplore(panelObj);
                        } else {
                            panelObj = createPanelAndView("Application User Add Or Remove ", "com.atachi.base.designer.appuser.appuser_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    }
                });
            }
        function loadAppUserModification(oControlEvent) {
                collapseOtherNodes(appUserNode);
                entityName = "ApplicationUser";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj = createPanelAndView("Application User Add Or Remove ", "com.atachi.base.designer.appuser.appuser_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadOperationQCViewModification(oControlEvent) {
                collapseOtherNodes(operationQCNode);
                entityName 		= "OperationQC";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj 		= createPanelAndView("OperationQC Add Or Remove ", "com.atachi.base.designer.operationQC.operation_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadOperationQCViewExplore(oControlEvent) {
                collapseOtherNodes(operationQCNode);
                objectKeyGlobal 			= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var operationQCModel 		= new sap.ui.model.json.JSONModel();
                var viewData				= {};
                viewData.EntityName 		= "OperationQC";
                if (FILTER.OperationQC) 	{
                    viewData.Condition 		= [{
                        ColumnName	: FILTER.OperationQC.ColumnName,
                        Value		: FILTER.OperationQC.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 		= {
                    OperationName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "OperationName",
                    Desc	: false
                }];
                viewData.schemaName 			= schemaPackName;
                viewData.cdsName 				= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success: function(data) {
                        operationQCModel.setData({
                            operationRows: data
                        });
                        sap.ui.getCore().setModel(operationQCModel, "operationQCModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("OperationQC Explore ", "com.atachi.base.designer.operationQC.operation_explore");
                            setLayoutExplore(panelObj);
                            operationQCNode.expand();
                        } else {
                            panelObj = createPanelAndView("OperationQC Add Or Remove ", "com.atachi.base.designer.operationQC.operation_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }

        function loadPdsQCViewModification(oControlEvent) {
                collapseOtherNodes(pdsQCNode);
                entityName 			= "ProcessDataSetQC";
                objectKeyGlobal 	= oControlEvent.getSource().getText();
                panelObj 			= createPanelAndView("ProcessDataSet QC Add Or Remove ", "com.atachi.base.designer.pdsQC.pds_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadPdsQCViewExplore(oControlEvent) {
                collapseOtherNodes(pdsQCNode);
                objectKeyGlobal 			= oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var pdsQCModel 				= new sap.ui.model.json.JSONModel();
                var viewData	 			= {};
                viewData.EntityName 		= "ProcessDataSetQC";
                if (FILTER.ProcessDataSetQC) {
                    viewData.Condition 		= [{
                        ColumnName	: FILTER.ProcessDataSetQC.ColumnName,
                        Value		: FILTER.ProcessDataSetQC.Value,
                        ConType		: "like"
                    }];
                }
                viewData.Projection 		= {
                    PdsName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "PdsName",
                    Desc		: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        pdsQCModel.setData({
                            pdsRows: data
                        });
                        sap.ui.getCore().setModel(pdsQCModel, "pdsQCModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("ProcessDataSet QC Explore ", "com.atachi.base.designer.pdsQC.pds_explore");
                            setLayoutExplore(panelObj);
                            pdsQCNode.expand();
                        } else {
                            panelObj = createPanelAndView("ProcessDataSet QC Add Or Remove ", "com.atachi.base.designer.pdsQC.pds_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
        function loadYcrQCViewModification(oControlEvent) {
                collapseOtherNodes(ycrQCNode);
                entityName = "YCRQC";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj = createPanelAndView("YCR QC Add Or Remove ", "com.atachi.base.designer.ycrQC.ycr_modification");
                setLayoutAddOrRemove(panelObj);
            }
  
        function loadYcrQCViewExplore(oControlEvent) {
                collapseOtherNodes(ycrQCNode);
                objectKeyGlobal = oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var ycrQCModel = new sap.ui.model.json.JSONModel();
                var viewData = {};
                viewData.EntityName = "YCRQC";
                if (FILTER.YCRQC) {
                    viewData.Condition = [{
                        ColumnName: FILTER.YCRQC.ColumnName,
                        Value: FILTER.YCRQC.Value,
                        ConType: "like"
                    }];
                }
                viewData.Projection = {
                    YcrName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "YcrName",
                    Desc: false
                }];
                viewData.schemaName 				= schemaPackName;
                viewData.cdsName 					= cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        ycrQCModel.setData({
                            ycrRows: data
                        });
                        sap.ui.getCore().setModel(ycrQCModel, "ycrQCModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("YCR QC Explore ", "com.atachi.base.designer.ycrQC.ycr_explore");
                            setLayoutExplore(panelObj);
                            ycrQCNode.expand();
                        } else {
                            panelObj = createPanelAndView("YCR QC Add Or Remove ", "com.atachi.base.designer.ycrQC.ycr_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
        function loadBmrQCViewModification(oControlEvent) {
                collapseOtherNodes(bmrQCNode);
                entityName = "BmrQC";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj = createPanelAndView("BmrQC Add Or Remove ", "com.atachi.base.designer.bmrQC.bmr_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadBmrQCViewExplore(oControlEvent) {
            collapseOtherNodes(bmrQCNode);
            objectKeyGlobal = oControlEvent.getSource().getText();
            setAndDisableEntity(objectKeyGlobal);
            var bmrQCModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
            viewData.EntityName = "BmrQC";
            if (FILTER.BmrQC) {
                viewData.Condition = [{
                    ColumnName: FILTER.BmrQC.ColumnName,
                    Value: FILTER.BmrQC.Value,
                    ConType: "like"
                }];
            }
            viewData.Projection = {
                BmrName: true
            };
            viewData.OrderBy = [{
                ColumnName: "BmrName",
                Desc: false
            }];
            viewData.schemaName 				= schemaPackName;
            viewData.cdsName 					= cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    bmrQCModel.setData({
                        bmrRows: data
                    });
                    sap.ui.getCore().setModel(bmrQCModel, "bmrQCModel");
                    if (data != null && data.length > 0) {
                        createAuditPanel();
                        panelObj = createPanelAndView("BmrQC Explore ", "com.atachi.base.designer.bmrQC.bmr_explore");
                        setLayoutExplore(panelObj);
                        bmrQCNode.expand();
                    } else {
                        panelObj = createPanelAndView("BmrQC Add Or Remove ", "com.atachi.base.designer.bmrQC.bmr_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadBmrItemQCViewModification(oControlEvent) {
                collapseOtherNodes(bmritemQCNode);
                entityName = "BmrItemQC";
                objectKeyGlobal = oControlEvent.getSource().getText();
                panelObj = createPanelAndView("BmrItemQC Add Or Remove ", "com.atachi.base.designer.bmritemQC.bmritem_modification");
                setLayoutAddOrRemove(panelObj);
            }
        function loadBmrItemQCViewExplore(oControlEvent) {
                collapseOtherNodes(bmritemQCNode);
                objectKeyGlobal = oControlEvent.getSource().getText();
                setAndDisableEntity(objectKeyGlobal);
                var bmritemQCModel = new sap.ui.model.json.JSONModel();
                var viewData = {};
                viewData.EntityName = "BmrItemQC";
                if (FILTER.BmrItemQC) {
                    viewData.Condition = [{
                        ColumnName: FILTER.BmrItemQC.ColumnName,
                        Value: FILTER.BmrItemQC.Value,
                        ConType: "like"
                    }];
                }
                viewData.Projection = {
                    BmrItemName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "BmrItemName",
                    Desc: false
                }];
                viewData.schemaName 				= schemaPackName;
                viewData.cdsName 					= cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        bmritemQCModel.setData({
                            bmritemRows: data
                        });
                        sap.ui.getCore().setModel(bmritemQCModel, "bmritemQCModel");
                        if (data != null && data.length > 0) {
                            createAuditPanel();
                            panelObj = createPanelAndView("Bmr ItemQC Explore ", "com.atachi.base.designer.bmritemQC.bmritem_explore");
                            setLayoutExplore(panelObj);
                            bmritemQCNode.expand();
                        } else {
                            panelObj = createPanelAndView("Bmr ItemQC Add Or Remove ", "com.atachi.base.designer.bmritemQC.bmritem_modification");
                            setLayoutAddOrRemove(panelObj);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
        function loadPLCViewExplore(oControlEvent) {
            objectKeyGlobal = oControlEvent.getSource().getText();
            var PLCTagModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
            viewData.EntityName = "KepwarePLCFieldData";
            viewData.Projection = {
                TagName: true
            };
            viewData.OrderBy = [{
                ColumnName: "TagID",
                Desc: false
            }];
            viewData.schemaName 				= schemaPackName;
            viewData.cdsName 					= cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    PLCTagModel.setData({
                        PLCTagNamerows: data
                    });
                    sap.ui.getCore().setModel(PLCTagModel, "PLCTagModel");
                    if (data != null && data.length > 0) {
                        console.log('PLCTagModelcols-' + PLCTagModel.getJSON());
                        createAuditPanel();
                        panelObj = createPanelAndView("PLCTagData Explore ", "com.atachi.base.designer.PLCTags.PLCTags_modification");
                        setLayoutExplore(panelObj);
                        PLCTagNode.expand();
                    } else {
                        panelObj = createPanelAndView("PLCTagsData Update ", "com.atachi.base.designer.PLCTags.PLCTags_modification");
                        setLayoutAddOrRemove(panelObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                    else attributeSetResponse.setText("Invalid Service Name");
                },
            });
            collapseOtherNodes(PLCTagNode);
            setAndDisableEntity(objectKeyGlobal);
        }

        function loadPLCViewModification(oControlEvent) {
            collapseOtherNodes(PLCTagNode);
            entityName = "KepwarePLCData";
            console.log('KepwareView:', 'PLCTags_modification');
            objectKeyGlobal = oControlEvent.getSource().getText();
            panelObj = createPanelAndView("PLCTagData Update ", "com.atachi.base.designer.PLCTags.PLCTags_modification");
            setLayoutAddOrRemove(panelObj);
        }
        function initialAppUserView() {
                entityName = "ApplicationUser";
                createAuditPanel();
                panelObj = createPanelAndView("Application User Explore ", "com.atachi.base.designer.appuser.appuser_explore");
                setLayoutExplore(panelObj);
            }
            // this function is use to load attribute set data.
        function loadattrSetData() {
                var attrSetModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "AttributeSet";
                oAttributeMapData.Condition = [{
                    ColumnName: "EntityName",
                    Value: entityName
                }, {
                    ColumnName: "EntityKey",
                    Value: objectKeyGlobal
                }];
                oAttributeMapData.schemaName 				= schemaPackName;
                oAttributeMapData.cdsName 					= cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data == "") attrSetModel.setData({
                            attrSetRow: {}
                        });
                        else attrSetModel.setData({
                            attrSetRow: data[0]
                        });
                        console.log('attrSetModel' + attrSetModel.getJSON());
                        console.log('string_1' + attrSetModel.getObject("attrSetModel>/attrSetRow/String_1"));
                        sap.ui.getCore().setModel(attrSetModel, "attrSetModel");
                        string1TF.bindValue("attrSetModel>/attrSetRow/String_1");
                        string2TF.bindValue("attrSetModel>/attrSetRow/String_2");
                        string3TF.bindValue("attrSetModel>/attrSetRow/String_3");
                        integer1TF.bindValue("attrSetModel>/attrSetRow/Integer_1");
                        integer2TF.bindValue("attrSetModel>/attrSetRow/Integer_2");
                        integer3TF.bindValue("attrSetModel>/attrSetRow/Integer_3");
                        float1TF.bindValue("attrSetModel>/attrSetRow/Float_1");
                        float2TF.bindValue("attrSetModel>/attrSetRow/Float_2");
                        float3TF.bindValue("attrSetModel>/attrSetRow/Float_3");
                        boolean1TF.bindValue("attrSetModel>/attrSetRow/Boolean_1");
                        boolean2TF.bindValue("attrSetModel>/attrSetRow/Boolean_2");
                        boolean3TF.bindValue("attrSetModel>/attrSetRow/Boolean_3");
                        binary1TF.bindValue("attrSetModel>/attrSetRow/Binary_1");
                        binary2TF.bindValue("attrSetModel>/attrSetRow/Binary_2");
                        binary3TF.bindValue("attrSetModel>/attrSetRow/Binary_3");
                        attributeSetResponse.setText("");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) attributeSetResponse.setText(JSON.stringify(response.responseText));
                        else attributeSetResponse.setText("Invalid Service Name");
                    },
                });
            }
            // creating layout for explore.
        rootAppLayout = new sap.ui.commons.layout.MatrixLayout({
            id: 'rootAppLayout',
            layoutFixed: true,
            width: '100%',
            columns: 3,
            widths: ['200px', '700px', '400px']
        });
        attrMapUpdateView = sap.ui.view({
            viewName: "com.atachi.base.designer.home.attribute_map_explore",
            type: sap.ui.core.mvc.ViewType.JS
        });
        attrMapUpdatePanel = new sap.ui.commons.Panel();
        attrMapUpdatePanel.setTitle(new sap.ui.core.Title({
            text: "Update User Attributes "
        }));
        attrMapUpdatePanel.setHeight("230px");
        attrMapUpdatePanel.addContent(attrMapUpdateView);
        attrMapView = sap.ui.view({
            viewName: "com.atachi.base.designer.home.attribute_map_modification",
            type: sap.ui.core.mvc.ViewType.JS
        });
        attrMapPanel = new sap.ui.commons.Panel();
        attrMapPanel.setTitle(new sap.ui.core.Title({
            text: "Update User Attributes "
        }));
        attrMapPanel.addContent(attrMapView);
        menuView = sap.ui.view({
            viewName: "com.atachi.base.designer.home.menu",
            type: sap.ui.core.mvc.ViewType.JS
        });
        menuCell = new sap.ui.commons.layout.MatrixLayoutCell();
        menuCell.addContent(mainMenuBar);
        menuCell.setColSpan(3);
        rootAppLayout.createRow(menuCell);
        treeViewCell.setRowSpan(5);
        treeViewCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        exploreCell = new sap.ui.commons.layout.MatrixLayoutCell();
        exploreCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        attrMapPanelCell = new sap.ui.commons.layout.MatrixLayoutCell();
        attrMapPanelCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        attrMapPanelCell.addContent(attrMapPanel);
        rootAppLayout.createRow(treeViewCell, exploreCell, attrMapPanelCell);
        historyCell = new sap.ui.commons.layout.MatrixLayoutCell();
        historyCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        attrMapUpdateCell = new sap.ui.commons.layout.MatrixLayoutCell();
        attrMapUpdateCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        attrMapUpdateCell.addContent(attrMapUpdatePanel);
        rootAppLayout.createRow(historyCell, attrMapUpdateCell);
        // this function is use to set layout for explore.
        function setLayoutExplore(tablePanel) {
                rootAppLayout.removeAllRows();
                rootAppLayout.createRow(menuCell);
                exploreCell.removeAllContent();
                exploreCell.addContent(tablePanel);
                rootAppLayout.createRow(treeViewCell, exploreCell, attrMapPanelCell);
                historyCell.removeAllContent();
                historyCell.addContent(auditPanel);
                rootAppLayout.createRow(historyCell, attrMapUpdateCell);
            }
            // this function is use to set layout and remove layout.
        function setLayoutAddOrRemove(addOrRemovePanel) {
        	console.log('loadSupplierViewExplore 15');
            rootAppLayout.removeAllRows();
            rootAppLayout.createRow(menuCell);
            exploreCell.removeAllContent();
            exploreCell.addContent(addOrRemovePanel);
            rootAppLayout.createRow(treeViewCell, exploreCell);
            historyCell.removeAllContent();
            historyCell.addContent(AttributeSetPanel);
            rootAppLayout.createRow(historyCell);
            console.log('loadSupplierViewExplore 115');
            loadattrSetData();
        }
        initialAppUserView();
        return rootAppLayout;
    }
});
// this function is use to set and disable entity node.
function setAndDisableEntity(entityValue) {
    entityName = entityValue;
    entityCombo.setValue(entityName);
    // entityCombo.fireChange(entityName);
    try {
        entityCombo.fireChange();
    } catch (exception) {
        console.log("Ignore this Message=" + exception.message);
    }
    entityCombo.setEnabled(false);
}