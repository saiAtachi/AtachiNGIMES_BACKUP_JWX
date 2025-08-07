sap.ui.jsview("problem.base.designer.home.listbox", {
    getControllerName: function() {
        return "problem.base.designer.home.listbox";
    },
    createContent: function(oController) {
        var selectedGroupName = objectKeyGlobal;
        var entityListCombo = null;
        var entityListTemplate = null;
        var existItems = {};
        entityListCombo = new sap.ui.commons.ComboBox();
        entityListCombo.setPlaceholder("Select Object");
        var entityName = null;
        entityListTemplate = new sap.ui.core.ListItem({
            text: "{listBoxEntityModel>TableName}"
        });
        itemResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var listBoxEntityModel = new sap.ui.model.json.JSONModel();
        // this view is use to load selected entity data.
        var viewData = {};
        viewData.EntityName = "Table";
        viewData.Condition = [{
            ColumnName: "TableType",
            Value: "1"
        }];
        viewData.Projection = {
            TableName: true
        };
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
                listBoxEntityModel.setData({
                    listBoxEntityRows: data
                });
                sap.ui.getCore().setModel(listBoxEntityModel, "listBoxEntityModel");
                entityListCombo.bindItems("listBoxEntityModel>/listBoxEntityRows", entityListTemplate);
                console.log('Combo box loaded-' + data.length);
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) 
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        // creating list box for avalable entity.
        availableListBox = new sap.ui.commons.ListBox();
        availableListBox.setWidth("160px");
        availableListBox.setHeight("205px");
        availableListBox.scrollToIndex(1);
        availableListBox.setAllowMultiSelect(true);
        // creating list box for selected entity.
        selectedListBox = new sap.ui.commons.ListBox();
        selectedListBox.setWidth("160px");
        selectedListBox.setHeight("205px");
        selectedListBox.scrollToIndex(1);
        selectedListBox.setAllowMultiSelect(true);
        availableListBox.removeAllItems();
        selectedListBox.removeAllItems();
        var existItemModel = new sap.ui.model.json.JSONModel();
        // this view is use to load group member list.
        viewData.EntityName = "GroupMembers";
        viewData.Condition = [{
            ColumnName: "GroupName",
            Value: selectedGroupName
        }];
        viewData.Projection = {
            MemberName: true,
            MemberType: true
        };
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
                existItemModel.setData({
                    memberRows: data
                });
                if (data.length > 0) {
                    existItems = data;
                    var existItemTemplate = new sap.ui.core.ListItem();
                    existItemTemplate.bindProperty("text", "MemberName");
                    selectedListBox.setModel(existItemModel);
                    selectedListBox.bindAggregation("items", "/memberRows", existItemTemplate);
                    entityListCombo.setValue(data[0].MemberType);
                    entityListCombo.setEditable(false);
                    try {
                        entityListCombo.fireChange();
                    } catch (exception) {
                        console.log("Ignore this Message=" + exception.message);
                    }
                } else {
                    existItems = data;
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1)
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        entityListCombo.attachChange(function() {
            entityName = entityListCombo.getValue();
            availableListBox.removeAllItems();
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = entityName;
            switch (entityName) {
                case "ApplicationUser":
                    oAttributeMapData.Projection = {
                        UserId: "MemberName"
                    };
                    break;
                case "Bom":
                    oAttributeMapData.Projection = {
                        BomName: true,
                        BomRevision: true
                    };
                    break;
                case "Part":
                    oAttributeMapData.Projection = {
                        PartName: true,
                        PartRevision: true
                    };
                    break;
                case "BomItem":
                    oAttributeMapData.Projection = {
                        BomItemName: "MemberName"
                    };
                    break;
                case "Certification":
                    oAttributeMapData.Projection = {
                        CertificationName: "MemberName"
                    };
                    break;
                case "Rule":
                    oAttributeMapData.Projection = {
                        RuleName: "MemberName"
                    };
                    break;
                case "Email":
                    oAttributeMapData.Projection = {
                        EmailName: "MemberName"
                    };
                    break;
                case "CheckList":
                    oAttributeMapData.Projection = {
                        CheckListName: "MemberName"
                    };
                    break;
                case "Configuration":
                    oAttributeMapData.Projection = {
                        ConfigurationName: "MemberName"
                    };
                    break;
                case "Customer":
                    oAttributeMapData.Projection = {
                        CustomerName: true,
                        AddressType: true
                    };
                    break;
                case "Supplier":
                    oAttributeMapData.Projection = {
                        SupplierName: true,
                        AddressType: true
                    };
                    break;
                case "Manufacturer":
                    oAttributeMapData.Projection = {
                        ManufacturerName: true,
                        AddressType: true
                    };
                    break;
                case "Transporter":
                    oAttributeMapData.Projection = {
                        TransporterName: true,
                        AddressType: true
                    };
                    break;
                case "DataCollectionSet":
                    oAttributeMapData.Projection = {
                        DcsName: "MemberName"
                    };
                    break;
                case "Equipment":
                    oAttributeMapData.Projection = {
                        EquipmentName: "MemberName"
                    };
                    break;
                case "Factory":
                    oAttributeMapData.Projection = {
                        FactoryName: "MemberName"
                    };
                    break;
                case "Operation":
                    oAttributeMapData.Projection = {
                        OperationName: "MemberName"
                    };
                    break;
                case "PageDetails":
                    oAttributeMapData.Projection = {
                        PageDetailsName: "MemberName"
                    };
                    break;
                case "Privileges":
                    oAttributeMapData.Projection = {
                        PrivilegesName: "MemberName"
                    };
                    break;
                case "ProductionLine":
                    oAttributeMapData.Projection = {
                        ProductionLineName: "MemberName"
                    };
                    break;
                case "ReasonCodes":
                    oAttributeMapData.Projection = {
                        ReasonCodesName: "MemberName"
                    };
                    break;
                case "Roles":
                    oAttributeMapData.Projection = {
                        RolesName: "MemberName"
                    };
                    break;
                case "WorkCenter":
                    oAttributeMapData.Projection = {
                        WorkCenterName: "MemberName"
                    };
                    break;
                case "WorkflowStep":
                    oAttributeMapData.Projection = {
                        WorkflowId: "MemberName"
                    };
                    break;
                case "Workflow":
                    oAttributeMapData.Projection = {
                        WorkflowName: "MemberName"
                    };
                    break;
                case "WorkInstruction":
                    oAttributeMapData.Projection = {
                        WorkInstructionName: "MemberName"
                    };
                    break;
                case "UOM":
                    oAttributeMapData.Projection = {
                        UOMName: "MemberName"
                    };
                    break;
                case "Label":
                    oAttributeMapData.Projection = {
                        LabelName: "MemberName"
                    };
                    break;
                case "Industry":
                    oAttributeMapData.Projection = {
                        IndustryName: "MemberName"
                    };
                    break;
                case "SamplingPlan":
                    oAttributeMapData.Projection = {
                        SamplingPlanName: "MemberName"
                    };
                    break;
            }
            oAttributeMapData.schemaName 		= schemaPackName;
            oAttributeMapData.cdsName 			= cdsName;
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
                    var flag = null;
                    for (var index = 0; data.length > index; index++) {
                        if (entityName == "Bom") {
                            data[index]["MemberName"] = data[index].BomName + "__" + data[index].BomRevision;
                        } else if (entityName == "Customer") {
                            data[index]["MemberName"] = data[index].CustomerName + "__" + data[index].AddressType;
                        } else if (entityName == "Manufacturer") {
                            data[index]["MemberName"] = data[index].ManufacturerName + "__" + data[index].AddressType;
                        } else if (entityName == "Transporter") {
                            data[index]["MemberName"] = data[index].TransporterName + "__" + data[index].AddressType;
                        } else if (entityName == "Supplier") {
                            data[index]["MemberName"] = data[index].SupplierName + "__" + data[index].AddressType;
                        } else if (entityName == "Part") {
                            data[index]["MemberName"] = data[index].PartName + "__" + data[index].PartRevision;
                        }
                        console.log("entityName=" + entityName + " , data[index].MemberName" + data[index].MemberName);
                        for (var index1 = 0; existItems.length > index1; index1++) {
                            if (data[index].MemberName == existItems[index1].MemberName) {
                                flag = "";
                                break;
                            } else {
                                flag = data[index].MemberName;
                            }
                        }
                        if (flag == null || !flag == "")
                        	availableListBox.addItem(new sap.ui.core.ListItem({
                            text: data[index].MemberName
                        }));
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });
        var addItemsButton = new sap.ui.commons.Button({
            press: addItemsToList,
        });
        addItemsButton.addStyleClass("tallButton");
        addItemsButton.setIcon("images/right_one.jpg");
        var addAllItemsButton = new sap.ui.commons.Button({
            press: addItemsToListAll,
        });
        addAllItemsButton.addStyleClass("tallButton");
        addAllItemsButton.setIcon("images/right_all.jpg");

        function addItemsToListAll() {
            if (availableListBox.getSelectedItems() != '') {
                entityListCombo.setEditable(false);
            }
            processItems(availableListBox.getItems());
        }

        function addItemsToList() {
                if (availableListBox.getSelectedItems() != '') {
                    entityListCombo.setEditable(false);
                }
                processItems(availableListBox.getSelectedItems());
            }
            // this function is use add selected items.		
        function processItems(items) {
            var itemArray = [];
            for (var index = 0; index < items.length; index++) {
                itemArray[itemArray.length] = items[index].getText();
            }
            var data = {};
            var createJSONData = {};
            if (items != null && items.length > 0) {
                entityListCombo.setEditable(false);
                console.log('items-' + items);
                data.MemberName = itemArray;
                data.MemberType = entityName;
                data.GroupName = selectedGroupName;
                data.Action = "ADD";
                createJSONData.EntityName = "GroupMembers";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = data;
                createJSONData.schemaName 		= schemaPackName;
                createJSONData.cdsName 			= cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/GroupMemberAddOrUpdateService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        if (response == "TRUE") {
                            for (var index = 0; index < items.length; index++) {
                                selectedListBox.addItem(new sap.ui.core.ListItem({
                                    text: items[index].getText()
                                }));
                                availableListBox.removeItem(items[index]);
                            }
                            itemResponse.setText("All item was added.");
                        } else {
                            itemResponse.setText("Some or All item was not added.");
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	itemResponse.setText(JSON.stringify(response.responseText));
                        else itemResponse.setText("Invalid Service Name");
                    },
                });
            } else {
             
                itemResponse.setText("Please select any item and continue.");
            }
        }
        var removeItemButton = new sap.ui.commons.Button({
            press: removeItemsToList,
        });
        removeItemButton.addStyleClass("tallButton");
        removeItemButton.setIcon("images/left_one.jpg");
        var removeAllItemButton = new sap.ui.commons.Button({
            press: removeItemsToListAll,
        });
        removeAllItemButton.addStyleClass("tallButton");
        removeAllItemButton.setIcon("images/left_all.jpg");

        function removeItemsToListAll() {
            entityListCombo.setEditable(true);
            processRemoveItems(selectedListBox.getItems());
        }

        function removeItemsToList() {
                entityListCombo.setEditable(true);
                processRemoveItems(selectedListBox.getSelectedItems());
            }
            // this function is use to remove selected items.
        function processRemoveItems(items) {
                var itemArray = [];
                for (var index = 0; index < items.length; index++) {
                    itemArray[itemArray.length] = items[index].getText();
                }
                var data = {};
                var createJSONData = {};
                if (items != null && items.length > 0) {
                    console.log('items-' + items);
                    data.MemberName = itemArray;
                    data.MemberType = entityName;
                    data.GroupName = selectedGroupName;
                    data.Action = "REMOVE";
                    createJSONData.EntityName = "GroupMembers";
                    createJSONData.SessionUser = sessionUserId;
                    createJSONData.JSONEntityData = data;
                    createJSONData.KeyData = data;
                    createJSONData.schemaName 		= schemaPackName;
                    createJSONData.cdsName 			= cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/GroupMemberAddOrUpdateService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            console.log("Result==>", response);
                            if (response == "TRUE") {
                                for (var index = 0; index < items.length; index++) {
                                    availableListBox.addItem(new sap.ui.core.ListItem({
                                        text: items[index].getText()
                                    }));
                                    selectedListBox.removeItem(items[index]);
                                }
                                itemResponse.setText("All item was removed.");
                            } else {
                                itemResponse.setText("Some or All item was not removed.");
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1)
                            	itemResponse.setText(JSON.stringify(response.responseText));
                            else itemResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                 
                    itemResponse.setText("Please select any item and continue.");
                }
            }
            // creating layout for list box.
        listBoxLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '430px',
            columns: 3,
            widths: ['180px', '65px', '180px']
        });
        var availableItemsTV = new sap.ui.commons.TextView({
            text: "Available Items",
            design: sap.ui.commons.TextViewDesign.H4
        });
        var selectedItemsTV = new sap.ui.commons.TextView({
            text: "Selected Items",
            design: sap.ui.commons.TextViewDesign.H4
        });
        var emptyMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        availableListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        availableListBoxMLC.setRowSpan(4);
        availableListBoxMLC.addContent(availableListBox);
        selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(4);
        selectedListBoxMLC.addContent(selectedListBox);
        listBoxLayout.createRow(entityListCombo);
        listBoxLayout.createRow(availableItemsTV, emptyMLC, selectedItemsTV);
        listBoxLayout.createRow(availableListBoxMLC, addItemsButton, selectedListBoxMLC);
        listBoxLayout.createRow(addAllItemsButton);
        listBoxLayout.createRow(removeItemButton);
        listBoxLayout.createRow(removeAllItemButton);
        itemResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        itemResponseMLC.setColSpan(3);
        itemResponseMLC.addContent(itemResponse);
        listBoxLayout.createRow(itemResponseMLC);
        return listBoxLayout;
    }
});