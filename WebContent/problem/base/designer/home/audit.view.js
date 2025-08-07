sap.ui.jsview("problem.base.designer.home.audit", {
    getControllerName: function() {
        return "problem.base.designer.home.audit";
    },
    createContent: function(oController) {
        var appUserDeletedCombo = null;
        var oComboDeletedTemplate = null;
        var appUserDeletedModel = new sap.ui.model.json.JSONModel();
        appUserDeletedCombo = new sap.ui.commons.ComboBox();
        oComboDeletedTemplate = new sap.ui.core.ListItem({
            text: "{deletedUsers>EntityKey}"
        });
        var trxModel = new sap.ui.model.json.JSONModel();
        useridDeletedComboLebel = new sap.ui.commons.Label({
            text: "Deleted " + entityName,
            labelFor: "appUserDeletedCombo"
        });
        // creating table for audit view.
        trxTable = new sap.ui.table.DataTable({
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        trxTable.setWidth("1100px");
        initialize();
        // this view is use to load modeltransaction data.
        function initialize() {
    
                var oInputModelTransactionJson = {
                    EntityName: "ModelTransaction",
                    InputParameters: {
                        EntityName: entityName,
                        TransactionName: "OBJECT_DELETED"
                    },
                    Projection: {
                        EntityKey: true
                    },
                    OrderBy: {}
                };
                var viewAuditData = {};
                viewAuditData.EntityName = "ModelTransaction";
                viewAuditData.Condition = [{
                    ColumnName: "EntityName",
                    Value: entityName
                }, {
                    ColumnName: "TransactionName",
                    Value: "DELETE"
                }];
                viewAuditData.Projection = {
                    EntityKey: true
                };
                viewAuditData.schemaName 		= schemaPackName;
                viewAuditData.cdsName 			= cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewAuditData),
                    dataType: "json",
                    /*	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                    success: function(data) {
                        console.log('appUserDeletedData-' + data);
                        appUserDeletedModel.setData({
                            deletedUserIds: data
                        });
                        console.log('appUserDeletedModel-' + appUserDeletedModel.getJSON());
                        sap.ui.getCore().setModel(appUserDeletedModel, "deletedUsers");
                        appUserDeletedCombo.bindItems("deletedUsers>/deletedUserIds", oComboDeletedTemplate);
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) 
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            // this view is use to load model transaction.
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "AttributeMap";
        oAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "ModelTransaction"
        }];
        oAttributeMapData.schemaName 		= schemaPackName;
        oAttributeMapData.cdsName 			= cdsName;
        
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData),
            dataType: "json",
            /*		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
            success: function(data) {
                modelTrxCols = data;
                for (var index = 0; modelTrxCols.length > index; index++) {
                    if (modelTrxCols[index].UserAttribute == null || modelTrxCols[index].UserAttribute == "") {
                        modelTrxCols[index].UserAttribute = modelTrxCols[index].ApplicationAttribute;
                    }
                }
                trxData = {};
                trxModel.setData({
                    trxRows: trxData,
                    trxCols: modelTrxCols
                });
                trxTable.setModel(trxModel);
                trxTable.bindAggregation("columns", "/trxCols", function(sId, oContext) {
                    var textTF = new sap.ui.commons.TextField();
                    textTF.setEditable(stringToBoolean(oContext.getProperty("ColumnEditType")));
                    return new sap.ui.table.Column(sId, {
                        label: "{UserAttribute}",
                        template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                    });
                });
                trxTable.bindRows("/trxRows");
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) 
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        // this function is use to delete application user data.
        appUserDeletedCombo.attachChange(function() {
            var entityKey = appUserDeletedCombo.getValue();
            entityCombo.setValue("ModelTransaction");
            try {
                entityCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            entityCombo.setEnabled(false);
            console.log("appUserDeletedCombo userid-" + entityKey);
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "AttributeMap";
            oAttributeMapData.Condition = [{
                ColumnName: "ObjectType",
                Value: "ModelTransaction"
            }];
            oAttributeMapData.schemaName 		= schemaPackName;
            oAttributeMapData.cdsName 			= cdsName;
            
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                /*	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                success: function(data) {
                    modelTrxCols = data;
                    for (var index = 0; modelTrxCols.length > index; index++) {
                        if (modelTrxCols[index].UserAttribute == null || modelTrxCols[index].UserAttribute == "") {
                            modelTrxCols[index].UserAttribute = modelTrxCols[index].ApplicationAttribute;
                        }
                    }
                    var viewModelTransactionData = {};
                    viewModelTransactionData.EntityName = "ModelTransaction";
                    viewModelTransactionData.Condition = [{
                        ColumnName: "EntityKey",
                        Value: entityKey
                    }];
                 
                    viewModelTransactionData.TimeZone = [{
                        ColumnName: "TransactionTime"
                    }];
                    viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                    viewModelTransactionData.schemaName 		= schemaPackName;
                    viewModelTransactionData.cdsName 			= cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewModelTransactionData),
                        dataType: "json",
                        /*			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                        success: function(trxData) {
                            trxModel.setData({
                                trxRows: trxData,
                                trxCols: modelTrxCols
                            });
                            trxTable.setModel(trxModel);
                            trxTable.bindAggregation("columns", "/trxCols", function(sId, oContext) {
                                var textTF = new sap.ui.commons.TextField();
                                textTF.setEditable(stringToBoolean(oContext.getProperty("ColumnEditType")));
                                return new sap.ui.table.Column(sId, {
                                    label: "{UserAttribute}",
                                    template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                                });
                            });
                            trxTable.bindRows("/trxRows");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1)
                            	ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });
        var oLayout3 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: 'auto'
        });
        // creating layout for audit ui.
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '480px',
            columns: 2,
            widths: ['140px', '240px']
        });
        oLayoutSearch.createRow(useridDeletedComboLebel, appUserDeletedCombo);
        oLayout3.createRow(oLayoutSearch);
        oMLC2 = new sap.ui.commons.layout.MatrixLayoutCell();
        oMLC2.setColSpan(9);
        oMLC2.addContent(trxTable);
        oLayout3.createRow(oMLC2);
        var appUserHistoryPanel = new sap.ui.commons.Panel();
        appUserHistoryPanel.setTitle(new sap.ui.core.Title({
            text: "Audit "
        }));
        appUserHistoryPanel.addContent(oLayout3);
        return oLayout3;
    }
});