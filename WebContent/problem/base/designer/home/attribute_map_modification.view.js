sap.ui.jsview("problem.base.designer.home.attribute_map_modification", {
    getControllerName: function() {
        return "problem.base.designer.home.attribute_map_modification";
    },
    createContent: function(oController) {
        var attributeModel = new sap.ui.model.json.JSONModel();
        var columnNameModel = new sap.ui.model.json.JSONModel();
        var attributeColumnModel = new sap.ui.model.json.JSONModel();
        var attributeComboModel = new sap.ui.model.json.JSONModel();
        entityCombo = null;
        var entityComboTemplate = null;
        var statusTextView = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        // This function is used to build the Odata url using
        // the application
        // url.
        entityCombo = new sap.ui.commons.ComboBox();
        // entityCombo.setEditable(false);
        entityComboTemplate = new sap.ui.core.ListItem({
            text: "{entityComboRows>TableName}"
        });
        entityComboLebel = new sap.ui.commons.Label({
            text: "Enter or Select Entity :",
            labelFor: "entityCombo"
        });
        appAttrLabel = new sap.ui.commons.Label({
            text: "Application Attribute:",
            labelFor: "ApplicationAttribute"
        });
        appAttrCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        appAttrComboTemplate = new sap.ui.core.ListItem({
            text: "{columnNameModel>ColumnName}"
        });
        appAttrComboLebel = new sap.ui.commons.Label({
            text: "Enter or Select Entity :",
            labelFor: "appAttrCombo"
        });
        colEditTypeLabel = new sap.ui.commons.Label({
            text: "Column Edit Type:",
            labelFor: "colEditType"
        });
        colEditTypeTF = new sap.ui.commons.ComboBox();
        colEditTypeTF.setTooltip("Select Column Edit Type");
        colEditTypeTF.addItem(new sap.ui.core.ListItem({
            text: "FALSE"
        }));
        colEditTypeTF.addItem(new sap.ui.core.ListItem({
            text: "TRUE"
        }));
        // Create App User button
        addAppAttrButton = new sap.ui.commons.Button({
            text: "Add Application Attribute",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addApplicationAttribute
        });
        // Create App User button
        enableButton = new sap.ui.commons.Button({
            text: "Enable",
            press: function() {
                entityCombo.setEnabled(true);
            }
        });
        // Create App User button
        removeAppAttrButton = new sap.ui.commons.Button({
            text: "Remove Application Attribute",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: removeApplicationAttribute
        });
        var attributeMapCols = {};
        var applicationAttribute = '';
        loadAttributeMapTable();
        // this function is use to load attribute map.
        function loadAttributeMapTable() {
            /*
             * $.get(capaService + "/ModellingContentView",
             * function(data) {
             */
            var viewTableNameData = {};
            viewTableNameData.EntityName = "Table";
            viewTableNameData.Condition = [{
                ColumnName: "TableType",
                Value: ["1", "2", "3", "4", "7", "8"]
            }];
            viewTableNameData.Projection = {
                TableName: true
            };
            viewTableNameData.schemaName = schemaPackName;
            viewTableNameData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewTableNameData),
                dataType: "json",
                /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                success: function(data) {
                    attributeComboModel.setData({
                        rowsEntity: data
                    });
                    sap.ui.getCore().setModel(attributeComboModel, "entityComboRows");
                    entityCombo.bindItems("entityComboRows>/rowsEntity", entityComboTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            /*
             * $.get(capaService +
             * "/AttributeMapView(objectTypeParam='AttributeMap')",
             * function(data) {
             */
            var viewAttributeMapData = {};
            viewAttributeMapData.EntityName = "AttributeMap";
            viewAttributeMapData.Condition = [{
                ColumnName: "ObjectType",
                Value: "AttributeMap"
            }];
            viewAttributeMapData.schemaName = schemaPackName;
            viewAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewAttributeMapData),
                dataType: "json",
                /*	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                success: function(data) {
                    for (var index = 0; data.length > index; index++) {
                        if (data[index].UserAttribute == null || data[index].UserAttribute == "") {
                            data[index].UserAttribute = data[index].ApplicationAttribute;
                        }
                    }
                    attributeMapCols = data;
                    /*
                     * $.get(capaService +
                     * "/AttributeMapViewAll",
                     * function(data) {
                     */
                    var viewData = {};
                    viewData.EntityName = "AttributeMap";
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                        success: function(data) {
                            attributeModel.setData({
                                attMapCols: attributeMapCols,
                                rows: data
                            });
                            attributeDataTable.setModel(attributeModel);
                            attributeDataTable.bindAggregation("columns", "/attMapCols", function(sId, oContext) {
                                var textTF = new sap.ui.commons.TextField();
                                textTF.setPlaceholder("Edit and Hit Enter Key");
                                // textTF.setEditable(stringToBoolean(oContext.getProperty("ColumnEditType")));
                                textTF.attachChange(textFieldChangeHandler);
                                return new sap.ui.table.Column(sId, {
                                    label: "{UserAttribute}",
                                    template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                                });
                            });
                            attributeDataTable.bindRows("/rows");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        entityCombo.attachChange(function() {
            loadAndReloadAttrTable();
        });
        appAttrCombo.attachChange(function() {
            loadAndReloadAttrColumnTable();
        });
        // this function is use to load column name of attribute.
        function loadAndReloadAttrColumnTable() {
                /*
                 * objectTypeParam = entityCombo.getValue();
                 * appAttrParam = appAttrCombo.getValue();
                 * $.get(capaService +
                 * "/AppAttrMapView(objectTypeParam='" +
                 * objectTypeParam + "',appAttrParam='"+appAttrParam
                 * +"')", function(data) {
                 */
                var viewAttributeMapData1 = {};
                viewAttributeMapData1.EntityName = "AttributeMap";
                viewAttributeMapData1.Condition = [{
                    ColumnName: "ObjectType",
                    Value: objectTypeParam,
                    ConType: "and"
                }, {
                    ColumnName: "ApplicationAttribute",
                    Value: applicationAttribute,
                    ConType: "and"
                }];
                viewAttributeMapData1.schemaName = schemaPackName;
                viewAttributeMapData1.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewAttributeMapData1),
                    dataType: "json",
                    /*	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                    success: function(data) {
                        attributeColumnModel.setData({
                            columnValue: data
                        });
                        console.log('attributeColumnModel-' + attributeColumnModel.getJSON());
                        sap.ui.getCore().setModel(attributeColumnModel, "appAttrColumnModel");
                        colEditTypeTF.bindValue("appAttrColumnModel>/columnValue/ColumnEditType");
                        console.log('Values binded');
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            // this function is use to load update attribute map.
        var textFieldChangeHandler = function(oControlEvent) {
            var newValue = oControlEvent.getParameter("newValue").trim();
            updateStatusTextView.setText('Updating User Attribute...');
            var data = {};
            var createJSONData = {};
            var ObjectTypeParam = entityCombo.getValue();
            data.ApplicationAttribute = applicationAttribute;
            data.ObjectType = ObjectTypeParam;
            createJSONData.KeyData = {
                ApplicationAttribute: applicationAttribute,
                ObjectType: ObjectTypeParam
            };
            data.UserAttribute = newValue;
            data.schemaName = schemaPackName;
            data.cdsName = cdsName;
            createJSONData.JSONEntityData = data;
            createJSONData.Action = "updateUserAttribute";
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/AttributeMapService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createJSONData),
                dataType: "json",
                /*	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                success: function(response) {
                    updateStatusTextView.setText(response);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) updateStatusTextView.setText(JSON.stringify(response.responseText));
                    else updateStatusTextView.setText("Invalid Service Name");
                },
            });
        };
        // this function is use to load attribute into combo box.
        function loadAndReloadAttrTable() {
            objectTypeParam = entityCombo.getValue();
            /*
             * $.get(capaService +
             * "/EntityColumnList(entityNameParam='" +
             * objectTypeParam + "')", function(data) {
             */
            var viewAttributeMapData1 = {};
            viewAttributeMapData1.EntityName = "Table";
            viewAttributeMapData1.Condition = [{
                ColumnName: "TableName",
                Value: objectTypeParam,
                ConType: "and"
            }, ];
            viewAttributeMapData1.schemaName = schemaPackName;
            viewAttributeMapData1.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewAttributeMapData1),
                dataType: "json",
                /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                success: function(data) {
                    for (var index = 0; index < attributeSetArray.length; index++) {
                        data.push({
                            "ColumnName": attributeSetArray[index]
                        });
                    }
                    columnNameModel.setData({
                        rows: data
                    });
                    sap.ui.getCore().setModel(columnNameModel, "columnNameModel");
                    appAttrCombo.bindItems("columnNameModel>/rows", appAttrComboTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            /*
             * $.get(capaService +
             * "/AttributeMapView(objectTypeParam='" +
             * objectTypeParam + "')", function(data) {
             */
            // this view is use to load attribute map data.
            var viewAttributeMapData = {};
            viewAttributeMapData.EntityName = "AttributeMap";
            viewAttributeMapData.Condition = [{
                ColumnName: "ObjectType",
                Value: objectTypeParam
            }];
            viewAttributeMapData.schemaName = schemaPackName;
            viewAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewAttributeMapData),
                dataType: "json",
                /*	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                success: function(data) {
                    attributeModel.setData({
                        attMapCols: attributeMapCols,
                        rows: data
                    });
                    attributeDataTable.setModel(attributeModel);
                    sap.ui.getCore().setModel(attributeModel, "appAttrModel");
                    attributeDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        attributeDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            applicationAttribute = attributeModel.getProperty("ApplicationAttribute", selectedRow);
            console.log("ApplicationAttribute-" + applicationAttribute);
        });
        // this function is use to load application attribute.
        function addApplicationAttribute() {
                var data = {};
                var createJSONData = {};
                if (appAttrCombo.getValue() != "") {
                    var ObjectTypeParam = entityCombo.getValue();
                    var appAttrParam = "AttributeSetColumn/" + appAttrCombo.getValue();
                    if (ObjectTypeParam != '') {
                        data.ApplicationAttribute = appAttrParam;
                        data.ObjectType = ObjectTypeParam;
                        data.UserAttribute = appAttrCombo.getValue();
                        createJSONData.KeyData = {
                            ApplicationAttribute: appAttrParam,
                            ObjectType: ObjectTypeParam
                        };
                        data.ColumnEditType = colEditTypeTF.getValue();
                        data.schemaName = schemaPackName;
                        data.cdsName = cdsName;
                        createJSONData.JSONEntityData = data;
                        createJSONData.Action = "addApplicationAttribute";
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/designer/AttributeMapService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(createJSONData),
                            dataType: "json",
                            /*	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                            success: function(response) {
                                statusTextView.setText(response);
                                loadAndReloadAttrTable();
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) statusTextView.setText(JSON.stringify(response.responseText));
                                else statusTextView.setText("Invalid Service Name");
                            },
                        });
                    } else {
                        statusTextView.setText("Entity Attribute is not valid");
                    }
                } else {
                    statusTextView.setText(" Application Attribute is not valid");
                }
            }
            // this function is use to remove application attribute.
        function removeApplicationAttribute() {
                var createJSONData = {};
                var ObjectTypeParam = entityCombo.getValue();
                var appAttrParam = "AttributeSetColumn/" + appAttrCombo.getValue();
                if (ObjectTypeParam != '') {
                    createJSONData.KeyData = {
                        ApplicationAttribute: appAttrParam,
                        ObjectType: ObjectTypeParam
                    };
                    createJSONData.Action = "removeApplicationAttribute";
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/AttributeMapService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        /*		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
                        success: function(response) {
                            statusTextView.setText(response);
                            loadAndReloadAttrTable();
                            colEditTypeTF.setValue("");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) statusTextView.setText(JSON.stringify(response.responseText));
                            else statusTextView.setText("Invalid Service Name");
                        },
                    });
                } else {
                    statusTextView.setText("Either Entity or Application Attribute is empty");
                }
            }
            // creating layout for attribute set.
        attrLayout = new sap.ui.commons.layout.MatrixLayout({
            id: 'attrLayout',
            layoutFixed: true,
            width: '200px',
            height: '177px',
            columns: 3,
            widths: ['170px', '200px', '65px']
        });
        attrLayout.createRow(entityComboLebel, entityCombo);
        attrLayout.createRow(appAttrLabel, appAttrCombo);
        attrLayout.createRow(colEditTypeLabel, colEditTypeTF);
        attrLayout.createRow(addAppAttrButton, removeAppAttrButton);
        oMLC_TV = new sap.ui.commons.layout.MatrixLayoutCell();
        oMLC_TV.setColSpan(3);
        oMLC_TV.addContent(statusTextView);
        attrLayout.createRow(oMLC_TV);
        return attrLayout;
    }
});