sap.ui.jsview("com.atachi.base.designer.pageDetails.pageDetails_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.pageDetails.pageDetails_explore";
    },
    createContent: function(oController) {
        var trxModel = new sap.ui.model.json.JSONModel();
        var pageDetailsModel = new sap.ui.model.json.JSONModel();
        var pageDetailsDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        pageDetailsDataTable.setWidth("680px");
        var pageDetailsMapCols = null;
        var modelTrxCols = null;
        var oSearch = null;
        var searchLabel = new sap.ui.commons.Label({
            text: "Search By Page Details Name:",
        });
        oSearch = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear: true,
            startSuggestion: 0,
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
            Value: "ModelTransaction"
        }];
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName = cdsName;

        $.ajax({
            type		: "POST",
            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(oAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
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
        pageDetailsDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var pageDetailsKeyParam = pageDetailsModel.getProperty("PageDetailsName", selectedRow);
            console.log('pageDetailsKeyParam-' + pageDetailsKeyParam);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: pageDetailsKeyParam
            }, ];
            viewModelTransactionData.OrderBy = [{
                ColumnName: "TransactionTime",
                Desc: true
            }];
            viewModelTransactionData.TimeZone = [{
                ColumnName: "TransactionTime"
            }];
            viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;

            viewModelTransactionData.schemaName = schemaPackName;
            viewModelTransactionData.cdsName = cdsName;

            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewModelTransactionData),
                dataType	: "json",
                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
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
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });
        var viewAttributeMapData = {};
        viewAttributeMapData.EntityName = "AttributeMap";
        viewAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "PageDetails"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName = cdsName;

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
            success: function(data) {
                pageDetailsMapCols = data;
                console.log(pageDetailsMapCols.length);
                if (pageDetailsMapCols.length > 5) {
                    pageDetailsDataTable.setWidth(170 * pageDetailsMapCols.length + "px");
                } else {
                    pageDetailsDataTable.setWidth("680px");
                }
                for (var index = 0; pageDetailsMapCols.length > index; index++) {
                    if (pageDetailsMapCols[index].UserAttribute == null || pageDetailsMapCols[index].UserAttribute == "") {
                        pageDetailsMapCols[index].UserAttribute = pageDetailsMapCols[index].ApplicationAttribute;
                    }
                }
                loadAppUserData();
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) 
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "PageDetails";
            viewData.Condition = {};
            viewData.Projection = {
                PageDetailsName: true,
                PageDetailsDescription: true,
                Category: true,
                URL: true,
                Title: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewData.OrderBy = [{
                ColumnName: "PageDetailsName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;

            viewData.Limit = 500;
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
                success: function(data) {
                    pageDetailsModel.setData({
                        pageDetailsMapCols: pageDetailsMapCols,
                        rows: data
                    });
                    console.log("Bom===>", pageDetailsMapCols, data);
                    pageDetailsDataTable.setModel(pageDetailsModel);
                    pageDetailsDataTable.bindAggregation("columns", "/pageDetailsMapCols", function(sId, oContext) {
                        var textTF = new sap.ui.commons.TextField();
                        var sColumnId = oContext.getProperty("ApplicationAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{UserAttribute}",
                            template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                            sortProperty: sColumnId,
                            filterProperty: sColumnId
                        });
                    });
                    pageDetailsDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function loadAppUserDataFilter(filterValue) {
            var viewFilterData = {};
            viewFilterData.EntityName = "PageDetails";
            viewFilterData.Condition = [{
                ColumnName: "PageDetailsName",
                Value: filterValue,
                ConType: "like"
            }];
            viewFilterData.Projection = {
                PageDetailsName: true,
                PageDetailsDescription: true,
                Category: true,
                URL: true,
                Title: true,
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
                    pageDetailsModel.setData({
                        pageDetailsMapCols: pageDetailsMapCols,
                        rows: data
                    });
                    pageDetailsDataTable.setModel(pageDetailsModel);
                    pageDetailsDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: 'auto'
        });
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '480px',
            columns: 2,
            widths: ['150px', '240px']
        });
        oLayoutSearch.createRow(searchLabel, oSearch);
        oLayout2.createRow(oLayoutSearch);
        oLayout2.createRow(pageDetailsDataTable);
        return oLayout2;
    }
});