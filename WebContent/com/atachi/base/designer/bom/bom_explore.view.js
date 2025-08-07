sap.ui.jsview("com.atachi.base.designer.bom.bom_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.bom.bom_explore";
    },
    createContent: function(oController) {
        var trxModel     = new sap.ui.model.json.JSONModel();
        var bomModel     = new sap.ui.model.json.JSONModel();
        var bomDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 5,
            selectionMode  : sap.ui.table.SelectionMode.Single
        });
        bomDataTable.setWidth("680px");
        var bomMapCols   = null;
        var modelTrxCols = null;
        var oSearch      = null;
        var searchLabel  = new sap.ui.commons.Label({
            text: "Search By Bom Name:",
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        
        oSearch = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear      : true,
            startSuggestion  : 0,
            search: function(oEvent) {
                var filterValue = oEvent.getParameter("query");
                if (filterValue != "") {
                    loadAppUserDataFilter(filterValue + "%");
                } else {
                    loadAppUserData();
                }
            },
            suggest: function(oEvent) {
                var filterValue = oEvent.getParameter("value");
                if (filterValue != "") {
                    loadAppUserDataFilter(filterValue + "%");
                } else {
                    loadAppUserData();
                }
            }
        });
      
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "AttributeMap";
        oAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value     : "ModelTransaction"
        }];
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName    = cdsName;
        $.ajax({
            type		: "POST",
            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(oAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete	: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success		: function(data) {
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
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        bomDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var bomKeyParam = bomModel.getProperty("BomName", selectedRow) + "__" + bomModel.getProperty("BomRevision", selectedRow);
            console.log('bomKeyParam-' + bomKeyParam);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: bomKeyParam
            }, ];
            viewModelTransactionData.OrderBy = [{
                ColumnName: "TransactionTime",
                Desc: true
            }];
            viewModelTransactionData.TimeZone = [{
                ColumnName: "TransactionTime"
            }];
            viewModelTransactionData.schemaName = schemaPackName;
            viewModelTransactionData.cdsName    = cdsName;

            viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewModelTransactionData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success		: function(trxData) {
                    trxModel.setData({
                        trxRows: trxData,
                        trxCols: modelTrxCols
                    });
                    console.log('trxModel-' + trxModel.getJSON());
                    trxTable.setModel(trxModel);
                    trxTable.bindRows("/trxRows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });
       
        var viewAttributeMapData = {};
        viewAttributeMapData.EntityName = "AttributeMap";
        viewAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value     : "Bom"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName    = cdsName;
        $.ajax({
            type		: "POST",
            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(viewAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete	: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success		: function(data) {
                bomMapCols = data;
                console.log(bomMapCols.length);
                if (bomMapCols.length > 5) {
                    bomDataTable.setWidth(170 * bomMapCols.length + "px");
                } else {
                    bomDataTable.setWidth("680px");
                }
                for (var index = 0; bomMapCols.length > index; index++) {
                    if (bomMapCols[index].UserAttribute == null || bomMapCols[index].UserAttribute == "") {
                        bomMapCols[index].UserAttribute = bomMapCols[index].ApplicationAttribute;
                    }
                }
                loadAppUserData();
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "Bom";
            viewData.Condition = {};
            viewData.Projection = {
                BomName: true,
                BomRevision: true,
                Source: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewData.OrderBy = [{
                ColumnName: "BomName",
                Desc: false
            }];
            viewData.Limit = 500;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;

            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success		: function(data) {
                    bomModel.setData({
                        bomMapCols: bomMapCols,
                        rows: data
                    });
                    console.log("Bom===>", bomMapCols, data);
                    bomDataTable.setModel(bomModel);
                    bomDataTable.bindAggregation("columns", "/bomMapCols", function(sId, oContext) {
                        var textTF = new sap.ui.commons.TextField();
                        var sColumnId = oContext.getProperty("ApplicationAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{UserAttribute}",
                            template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                            sortProperty: sColumnId,
                            filterProperty: sColumnId
                        });
                    });
                    bomDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
       
        function loadAppUserDataFilter(filterValue) {
            var viewFilterData = {};
            viewFilterData.EntityName = "Bom";
            viewFilterData.Condition = [{
                ColumnName : "BomName",
                Value      : filterValue,
                ConType    : "like"
            }];
            viewFilterData.Projection = {
                BomName    : true,
                BomRevision: true,
                Source     : true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewFilterData.schemaName = schemaPackName;
            viewFilterData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewFilterData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success		: function(data) {
                    if (data.length > 0) {
                        ServerResponse.setText("");
                        bomModel.setData({
                            bomMapCols: bomMapCols,
                            rows: data
                        });
                        bomDataTable.setModel(bomModel);
                        bomDataTable.bindRows("/rows");
                        console.log("Data Found");
                    } else {
                        ServerResponse.setText("No Data Found");
                       
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width      : 'auto'
        });
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width      : '480px',
            columns    : 5,
            widths     : ['130px', '240px', '100px', "10px", '240px']
        });
        oLayoutSearch.createRow(searchLabel, oSearch, ServerResponse);
        oLayout2.createRow(oLayoutSearch);
        oLayout2.createRow(bomDataTable);
        return oLayout2;
    }
});