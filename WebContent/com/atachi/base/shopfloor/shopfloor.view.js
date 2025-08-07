var Unit_Start_Allowed_Before_Part_Issue = false;
var UNIT_STATUS_PROJECTION = {
    CurrentOperationName: true,
    QtyCreated: true,
    QtyStarted: true,
    WorkFlowName: true,
    UnitStatusKey: true,
    Status: true,
    CreationTime: true,
    UnitKey: {
        UnitNumber: true,
        UnitKey: true,
        PartKey: true,
        OrderItemObj: {
            OrderItemNumber: true,
            BomKey: true,
            OrderKey: {
                OrderNumber: true,
                ERPOrderNumber: true,
                PlannedCompletionDate: true
            }
        }
    },
    Transactions: {
        EmployeeId: true,
    }
};
var UNIT_HISTORY_PROJECTION = {
    UnitKey: {
        UnitNumber: true
    },
    CurrentOperationName: true,
    QtyCreated: true,
    QtyStarted: true,
    QtyCompleted: true,
    WorkFlowName: true,
    UnitHistoryKey: true,
    Status: true,
    ESignature: true,
    CreationTime: true,
    Transactions: {
        EmployeeId: true,
        EquipmentName: true,
        ProductionLine: true
    }
};
sap.ui.jsview("com.atachi.base.shopfloor.shopfloor", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.shopfloor";
    },
    createContent: function(oController) {
        console.log('Current Screen: shopfloor');
        if (ACTIVE_CONFIGURATION_OBJ.IndustryObject != undefined) {
            var shopfloorTreeCell = new sap.ui.commons.layout.MatrixLayoutCell();
            var shopfloorTreeLayout = new sap.ui.layout.VerticalLayout({
                width: "210px"
            });
            // Main shopfloor tree design and initialization
            var shopfloorTree = new sap.ui.commons.Tree({});
            shopfloorTree.setShowHeader(false);
            shopfloorTree.setWidth("200px");
            shopfloorTree.setShowHeaderIcons(true);
            shopfloorTree.setShowHorizontalScrollbar(false);
            shopfloorTree.destroyNodes();
            var industryType = ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName;
            var shopfloorTreePanel = new sap.ui.commons.Panel();
            if (industryType.toLowerCase() == "all") shopfloorTreePanel.setTitle(new sap.ui.core.Title({
                text: "Shop Floor Objects"
            }));
            else shopfloorTreePanel.setTitle(new sap.ui.core.Title({
                text: ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName
            }));
            var entityTypeList = [];

            function loadShopFloor() {
                var viewSFData = {};
                viewSFData.EntityName = "ConfigurationValues";
                viewSFData.Match = {
                    /*
                     * ConfigurationAttribute : { AttributeName :
                     * "SHOPFLOOR ITEMS" },
                     */
                    EntityName: ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName
                };
                viewSFData.Projection = {
                    EntityName: true,
                    AttributeValues: true,
                    ConfigurationAttribute: {
                        AttributeName: true
                    }
                };
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewSFData),
                    dataType: "json",
                    success: function(spItems) {
                        console.log("Shop floor Items=", spItems);
                        for (var i = 0; i < spItems.length; i++) {
                            var dataListStr = spItems[i].AttributeValues;
                            if (spItems[i].ConfigurationAttribute.AttributeName == "SHOPFLOOR ITEMS") {
                                entityTypeList = dataListStr.split(";");
                                // var entityTypeList =
                                // SHOPFLOOR_TREENODES.TreeNodes;
                                if (entityTypeList != null && entityTypeList.length > 0) {
                                    for (var index = 0; entityTypeList.length > index; index++) {
                                        if (entityTypeList[index] != "") {
                                            var node = new sap.ui.commons.TreeNode({
                                                text: entityTypeList[index],
                                                expanded: true,
                                                selected: exploreNodeView
                                            });
                                            shopfloorTree.addNode(node);
                                        }
                                    }
                                    shopfloorTreeLayout.addContent(shopfloorTree);
                                    shopfloorTreePanel.addContent(shopfloorTreeLayout);
                                    shopfloorTreePanel.setHeight("494px");
                                    shopfloorTreeCell.addContent(shopfloorTreePanel);
                                }
                            } else if (spItems[i].ConfigurationAttribute.AttributeName == "Unit_Start_Allowed_Before_Part_Issue") {
                                if (dataListStr == 'true') {
                                    Unit_Start_Allowed_Before_Part_Issue = true;
                                    }
                            }
                        }
                    }
                });
            }
            loadShopFloor();

            function exploreNodeView(oControlEvent) {
                var selectedNodeName = oControlEvent.getSource().getText();
                console.log("selectedNodeName=" + selectedNodeName);
                var entityTypeList = SHOPFLOOR_TREENODES.TreeNodes;
                for (var index = 0; entityTypeList.length > index; index++) {
                    if (selectedNodeName == entityTypeList[index].Node) {
                        var selectedViewName = entityTypeList[index].ViewName;
                        console.log("selectedViewName=" + selectedViewName);
                        var viewObject = createPanelAndView(selectedNodeName, "com.atachi.base.shopfloor." + selectedViewName);
                        shopfloorMainCell.removeAllContent();
                        shopfloorMainCell.addContent(viewObject);
                    }
                }
            }
            var shopfloorLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '1315px',
                columns: 2,
                widths: ['220px', '1095px']
            });
            shopfloorTreeCell.setRowSpan(5);
            shopfloorTreeCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
            var shopfloorMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
            shopfloorMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
            shopfloorLayout.createRow(shopfloorTreeCell, shopfloorMainCell);
            if (CONTEXT_OBJECT == null) {
                try {
                    var contextPage = sap.ui.view({
                        viewName: "com.atachi.base.designer.context.context",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    // var context =
                    // createPanelAndView(contextPage);
                    var panel = new sap.ui.commons.Panel();
                    panel.setTitle(new sap.ui.core.Title({
                        text: "Change Context"
                    }));
                    panel.removeAllContent();
                    panel.addContent(contextPage);
                    shopfloorMainCell.removeAllContent();
                    shopfloorMainCell.addContent(panel);
                } catch (e) {}
            }
            return shopfloorLayout;
        } else {
            mbox("WARNING", "Industry was not Configured", "Industry was not configured in the Active Configuration.Please check in Desinger Configuration.");
        }
    }
});

function checkAndCreateNCRLog(dcsName, attributeName, currentValue, lowVal, upVal) {
    if (ACTIVE_CONFIGURATION_OBJ != null && ACTIVE_CONFIGURATION_OBJ.NCR) {
        /*
         * $.get(capaService + "/" +
         * "getNCRObjectsView(objTypeParam='DataCollectionSet')", function(
         * data) {
         */
        var inputData = {};
        inputData.EntityName = "Rule";
        inputData.Condition = [{
            ColumnName: "Category",
            Value: "NCR"
        }];
        inputData.Projection = {
            RuleName: true
        };
        inputData.schemaName = schemaPackName;
        inputData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(inputData),
            dataType: "json",
            success: function(data) {
                if (data != null && data.length > 0) {
                    var ruleList = [];
                    for (var index = 0; index < data.length; index++) {
                        ruleList[index] = data[index].RuleName;
                    }
                    if (ruleList.length > 0) {
                        var viewData = {};
                        viewData.EntityName = "ConfigurationValues";
                        viewData.Match = {
                            ConfigurationAttribute: {
                                AttributeType: "DataCollectionSet"
                            }
                        };
                        viewData.Condition = [{
                            ColumnName: "EntityName",
                            Value: ruleList
                        }];
                        viewData.Projection = {
                            EntityName: true,
                            AttributeValues: true
                        };
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            success: function(dataList) {
                                console.log("dataList11:-", dataList);
                                var entityList = [];
                                for (var i = 0; i < dataList.length; i++) {
                                    var dataListStr = dataList[i].AttributeValues;
                                    var entityNameStr = dataList[i].EntityName;
                                    var dataListArr = dataListStr.split(";");
                                    console.log("dataListArr:-", dataListArr);
                                    if (dataListArr.indexOf(dcsName) != -1) {
                                        if (entityList.indexOf(entityNameStr) == -1) {
                                            entityList[entityList.length] = entityNameStr;
                                            console.log("entityList element added=" + entityNameStr + " Dcs Name=" + dcsName);
                                        }
                                    }
                                }
                                console.log("Final Rule List=" + entityList);
                                if (entityList.length > 0) createNCRLogAndSendEmail(entityList, dcsName, attributeName, currentValue, lowVal, upVal);
                                else console.log("Rules not available to send Notifications");
                            },
                        });
                    }
                }
            },
        });
    }
}