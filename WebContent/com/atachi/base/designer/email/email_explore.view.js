sap.ui.jsview("com.atachi.base.designer.email.email_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.email.email_explore";
    },
    createContent: function(oController) {
        var trxModel = new sap.ui.model.json.JSONModel();
        var emailModel = new sap.ui.model.json.JSONModel();
        var emailDataTable = new sap.ui.table.DataTable({
           
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
            
        });
        emailDataTable.setWidth("680px");
        var emailMapCols = null;
        var modelTrxCols = null;
        var oSearch = null;
        var searchLabel = new sap.ui.commons.Label({
            text: "Search By Email Name:",
        });
        // this function is use to search result.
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
        // this view is use to load column name of email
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
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        // this function is use to load select email data into Model Transaction table.
        emailDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var emailKey = emailModel.getProperty("EmailName", selectedRow);
            console.log('emailKey-' + emailKey);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: emailKey
            }];
            viewModelTransactionData.OrderBy = [{
                ColumnName: "TransactionTime",
                Desc: true
            }];
            viewModelTransactionData.TimeZone = [{
                ColumnName: "TransactionTime"
            }];
            viewModelTransactionData.schemaName = schemaPackName;
            viewModelTransactionData.cdsName = cdsName;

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
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(trxData) {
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
            Value: "Email"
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
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                emailMapCols = data;
                if (emailMapCols.length > 5) {
                    emailDataTable.setWidth(170 * (emailMapCols.length) + "px");
                } else {
                    emailDataTable.setWidth("680px");
                }
                for (var index = 0; emailMapCols.length > index; index++) {
                    if (emailMapCols[index].UserAttribute == null || emailMapCols[index].UserAttribute == "") {
                        emailMapCols[index].UserAttribute = emailMapCols[index].ApplicationAttribute;
                        console.log('Updated User Attribute');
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
        // this function is use to load email data into table.
        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "Email";
            viewData.Condition = {};
            viewData.Projection = {
                EmailName: true,
                FirstName: true,
                LastName: true,
                EmailDescription: true,
                AttributeSetColumn: ATTR_SET_PROJECTION
            };
            viewData.OrderBy = [{
                ColumnName: "EmailName",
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
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    emailModel.setData({
                        emailMapCols: emailMapCols,
                        rows: data
                    });
                    console.log('cols-' + emailModel.getJSON());
                    emailDataTable.setModel(emailModel);
                    emailDataTable.bindAggregation("columns", "/emailMapCols", function(sId, oContext) {
                        var textTF = new sap.ui.commons.TextField();
                        sColumnId = oContext.getProperty("ApplicationAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{UserAttribute}",
                            template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                            sortProperty: sColumnId,
                            filterProperty: sColumnId
                        });
                    });
                    emailDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to load selected email data into table.
        function loadAppUserDataFilter(filterValue) {
            var viewFilterData = {};
            viewFilterData.EntityName = "Email";
            viewFilterData.Condition = [{
                ColumnName: "EmailName",
                Value: filterValue,
                ConType: "like"
            }];
            viewFilterData.Projection = {
                EmailName: true,
                FirstName: true,
                LastName: true,
                EmailDescription: true,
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
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    emailModel.setData({
                        emailMapCols: emailMapCols,
                        rows: data
                    });
                    console.log('cols-' + emailModel.getJSON());
                    emailDataTable.setModel(emailModel);
                    emailDataTable.bindRows("/rows");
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
            width: 'auto'
        });
        // this is use to setting layout of search field.
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '480px',
            columns: 2,
            widths: ['120px', '240px']
        });
        oLayoutSearch.createRow(searchLabel, oSearch);
        oLayout2.createRow(oLayoutSearch);
        oLayout2.createRow(emailDataTable);
        return oLayout2;
    }
});