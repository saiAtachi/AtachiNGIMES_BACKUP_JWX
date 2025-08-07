sap.ui.jsview("com.atachi.base.shopfloor.Cockpit1", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Cockpit1";
    },
    createContent: function(oController) {
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        serverResponse.setText("Please Configure Buttons from Configuration Operation.");
        var StdButton = new sap.ui.commons.Button({
            text: "STR_TXN",
            width: "100px",
            height: "50px",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                viewName = "com.atachi.base.shopfloor.Standard_Transactions";
                var view = sap.ui.view({ viewName: viewName, type: sap.ui.core.mvc.ViewType.JS });
                mainPanel.removeAllContent();
                mainPanel.setTitle(new sap.ui.core.Title({ text: "Standard_Transactions" }));
                mainPanel.addContent(view);
                analyticMainCell.removeAllContent();
                analyticMainCell.addContent(mainPanel);
                layoutUnit.createRow(analyticMainCell);
            }
        });
        var checkListButton = new sap.ui.commons.Button({
            text: "CheckList",
            width: "100px",
            height: "50px",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                viewName = "com.atachi.base.shopfloor.Checklist";
                var view = sap.ui.view({ viewName: viewName, type: sap.ui.core.mvc.ViewType.JS });
                mainPanel.removeAllContent();
                mainPanel.setTitle(new sap.ui.core.Title({ text: "Check List" }));
                mainPanel.addContent(view);
                analyticMainCell.removeAllContent();
                analyticMainCell.addContent(mainPanel);
                layoutUnit.createRow(analyticMainCell);
            }
        });
        var dcsButton = new sap.ui.commons.Button({
            text: "DCS",
            width: "100px",
            height: "50px",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                viewName = "com.atachi.base.shopfloor.Data_Collection";
                var view = sap.ui.view({ viewName: viewName, type: sap.ui.core.mvc.ViewType.JS });
                mainPanel.removeAllContent();
                mainPanel.setTitle(new sap.ui.core.Title({ text: "Data_Collection" }));
                mainPanel.addContent(view);
                analyticMainCell.removeAllContent();
                analyticMainCell.addContent(mainPanel);
                layoutUnit.createRow(analyticMainCell);
            }
        });
        var lotSplitButton = new sap.ui.commons.Button({
            text: "LOT_SPLIT",
            width: "100px",
            height: "50px",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                viewName = "com.atachi.base.shopfloor.LotSplit";
                var view = sap.ui.view({ viewName: viewName, type: sap.ui.core.mvc.ViewType.JS });
                mainPanel.removeAllContent();
                mainPanel.setTitle(new sap.ui.core.Title({ text: "Lot Split" }));
                mainPanel.addContent(view);
                analyticMainCell.removeAllContent();
                analyticMainCell.addContent(mainPanel);
                layoutUnit.createRow(analyticMainCell);
            }
        });
        var lotMergeButton = new sap.ui.commons.Button({
            text: "LOT_MERGE",
            width: "100px",
            height: "50px",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                viewName = "com.atachi.base.shopfloor.lotMerging";
                var view = sap.ui.view({ viewName: viewName, type: sap.ui.core.mvc.ViewType.JS });
                mainPanel.removeAllContent();
                mainPanel.setTitle(new sap.ui.core.Title({ text: "Lot Merging" }));
                mainPanel.addContent(view);
                analyticMainCell.removeAllContent();
                analyticMainCell.addContent(mainPanel);
                layoutUnit.createRow(analyticMainCell);
            }
        });
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1100px',
            columns: 8,
            widths: ['120px', '160px', '120px', '130px', '120px', '120px', '100px', '100px']
        });
        var controlsList = [];
        var viewData = {};
        viewData.EntityName = "ConfigurationValues";
        viewData.Condition = [{
            ColumnName: "ConfigurationName",
            Value: configNameGlobal,
            ConType: "and"
        }, {
            ColumnName: "EntityName",
            Value: SHOPFLOOR_OPERATION_NAME,
            ConType: "and"
        }];
        viewData.Projection = {
            AttributeValues: true,
            ConfigurationAttribute: {
                AttributeType: true,
                AttributeName: true
            }
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewData),
            dataType: "json",
            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
            success: function(data) {
                var results = data;
                if (results != null && results.length > 0) {
                    for (var index = 0; index < results.length; index++) {
                        switch (results[index].ConfigurationAttribute.AttributeType) {
                            case 'Button':
                                var configButtonsStringLen = results[index].AttributeValues.length;
                                if (configButtonsStringLen != null && configButtonsStringLen > 0) {
                                    serverResponse.setText("");
                                    controlsList[controlsList.length] = StdButton;
                                }
                                break;
                            case 'DataCollectionSet':
                                console.log("Inside DCS--", results[index].AttributeValues);
                                var configDcsStringLen = results[index].AttributeValues.length;
                                if (configDcsStringLen != null && configDcsStringLen > 0) {
                                    serverResponse.setText("");
                                    controlsList[controlsList.length] = dcsButton;
                                }
                                break;
                            case 'CheckList':
                                console.log("Inside CheckList--", results[index].AttributeValues);
                                var configCheckListLen = results[index].AttributeValues.length;
                                if (configCheckListLen != null && configCheckListLen > 0) {
                                    serverResponse.setText("");
                                    controlsList[controlsList.length] = checkListButton;
                                }
                                break;
                            default:
                                console.log(results[index].ConfigurationAttribute.AttributeType + "=" + results[index].AttributeValues);
                        }
                    }
                    for (var index = 0; index < results.length; index++) {
                        switch (results[index].ConfigurationAttribute.AttributeName) {
                            case 'Lot_Split_Allowed':
                                console.log("Inside CheckList--", results[index].AttributeValues);
                                var Lot_Split_Allowed = results[index].AttributeValues;
                                if (Lot_Split_Allowed == "true") {
                                    serverResponse.setText("");
                                    controlsList[controlsList.length] = lotSplitButton;
                                }
                                break;
                            case 'Lot_Merge_Allowed':
                                console.log("Inside CheckList--", results[index].AttributeName);
                                var Lot_Merge_Allowed = results[index].AttributeValues;
                                if (Lot_Merge_Allowed == "true") {
                                    console.log("55555555555555");
                                    serverResponse.setText("");
                                    controlsList[controlsList.length] = lotMergeButton;
                                }
                                break;
                        }
                    }
                    console.log("Control list", controlsList);
                    layoutUnit.createRow(controlsList[0], controlsList[1], controlsList[2], controlsList[3], controlsList[4]);
                }
            }
        });
        var analyticMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
        analyticMainCell.setColSpan(9);
        analyticMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        var mainPanel = new sap.ui.commons.Panel({ showCollapseIcon: true });
        mainPanel.setHeight("500px");
        mainPanel.setWidth("1000px");
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(2);
        serverResponseMLC.addContent(serverResponse);
        viewName = "com.atachi.base.shopfloor.Standard_Transactions";
        var view = sap.ui.view({ viewName: viewName, type: sap.ui.core.mvc.ViewType.JS });
        mainPanel.removeAllContent();
        analyticMainCell.addContent(mainPanel);
        mainPanel.setTitle(new sap.ui.core.Title({ text: "Standard_Transactions" }));
        mainPanel.addContent(view);
        analyticMainCell.removeAllContent();
        layoutUnit.createRow(analyticMainCell);
        layoutUnit.createRow(serverResponseMLC);
        return layoutUnit;
    }
});