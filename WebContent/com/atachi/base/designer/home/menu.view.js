var attrSetProjection = {
    String_1	: true,
    String_2	: true,
    String_3	: true,
    Integer_1	: true,
    Integer_2	: true,
    Integer_3	: true,
    Boolean_1	: true,
    Boolean_2	: true,
    Boolean_3	: true,
    Float_1		: true,
    Float_2		: true,
    Float_3		: true,
    Binary_1	: true,
    Binary_2	: true,
    Binary_2	: true
};
var saveAsResponse = null;
sap.ui.jsview("com.atachi.base.designer.home.menu", {
    getControllerName: function() {
        return "com.atachi.base.designer.home.menu";
    },
    createContent: function(oController) {
        console.log("Current Screen: menu.view.js");
        var itemNameFlag = true;
        importModel 		= new sap.ui.model.json.JSONModel();
        modelTrxCols 		= null;
        exportLayout 		= new sap.ui.commons.layout.MatrixLayout();
        filterLayout 		= new sap.ui.commons.layout.MatrixLayout();
        saveAsLayout 		= new sap.ui.commons.layout.MatrixLayout();
        saveAsLayoutImport 	= new sap.ui.commons.layout.MatrixLayout();
        importLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed	: true,
            width		: '680px',
            columns		: 5,
            widths		: ['160px', '160px', '180px', '90px', '90px']
        });
        var detailId 	= [];
        importJobId 	= 0;
        var filterTable = new sap.ui.table.DataTable({
            width			: '600px',
            selectionMode	: sap.ui.table.SelectionMode.Single,
            editable		: true,
        });
        var filterModel = new sap.ui.model.json.JSONModel();
        FILTER_OBJECT = {
            "FilterObjects": [{
                "EntityName": "ApplicationUser",
                "ColumnName": "UserId"
            }, {
                "EntityName": "Bom",
                "ColumnName": "BomName"
            }, {
                "EntityName": "BomItem",
                "ColumnName": "BomItemName"
            }, {
                "EntityName": "Bmr",
                "ColumnName": "BmrName"
            }, {
                "EntityName": "BmrItem",
                "ColumnName": "BmrItemName"
            }, {
                "EntityName": "Configuration",
                "ColumnName": "ConfigurationName"
            }, {
                "EntityName": "Certification",
                "ColumnName": "CertificationName"
            }, {
                "EntityName": "CheckList",
                "ColumnName": "CheckListName"
            }, {
                "EntityName": "Customer",
                "ColumnName": "CustomerName"
            }, {
                "EntityName": "Formula",
                "ColumnName": "FormulaName"
            }, {
                "EntityName": "Manufacturer",
                "ColumnName": "ManufacturerName"
            }, {
                "EntityName": "Supplier",
                "ColumnName": "SupplierName"
            }, {
                "EntityName": "Transporter",
                "ColumnName": "TransporterName"
            }, {
                "EntityName": "DataCollectionSet",
                "ColumnName": "DcsName"
            }, {
                "EntityName": "ProcessDataSet",
                "ColumnName": "PdsName"
            }, {
                "EntityName": "Abbreviation",
                "ColumnName": "AbbreviationName"
            }, {
                "EntityName": "YCR",
                "ColumnName": "YcrName"
            }, {
                "EntityName": "LineClearanceCheck",
                "ColumnName": "LccName"
            }, {
                "EntityName": "Email",
                "ColumnName": "EmailName"
            }, {
                "EntityName": "Equipment",
                "ColumnName": "EquipmentName"
            }, {
                "EntityName": "EquipmentCategory",
                "ColumnName": "EquipmentCategoryName"
            }, {
                "EntityName": "EProcedure",
                "ColumnName": "EProcedureName"
            }, {
                "EntityName": "Factory",
                "ColumnName": "FactoryName"
            }, {
                "EntityName": "Groups",
                "ColumnName": "GroupName"
            }, {
                "EntityName": "Industry",
                "ColumnName": "IndustryName"
            }, {
                "EntityName": "Label",
                "ColumnName": "LabelName"
            }, {
                "EntityName": "Operation",
                "ColumnName": "OperationName"
            }, {
                "EntityName": "PageDetails",
                "ColumnName": "PageDetailsName"
            }, {
                "EntityName": "Part",
                "ColumnName": "PartName"
            }, {
                "EntityName": "Pbom",
                "ColumnName": "PbomName"
            }, {
                "EntityName": "PbomItem",
                "ColumnName": "PbomItemName"
            }, {
                "EntityName": "PackingMaterial",
                "ColumnName": "PackingMaterialName"
            }, {
                "EntityName": "Prefix",
                "ColumnName": "PrefixName"
            }, {
                "EntityName": "Privileges",
                "ColumnName": "PrivilegesName"
            }, {
                "EntityName": "ProductionLine",
                "ColumnName": "ProductionLineName"
            }, {
                "EntityName": "ReasonCodes",
                "ColumnName": "ReasonCodesName"
            }, {
                "EntityName": "Roles",
                "ColumnName": "RolesName"
            }, {
                "EntityName": "Rule",
                "ColumnName": "RuleName"
            }, {
                "EntityName": "WorkCenter",
                "ColumnName": "WorkCenterName"
            }, {
                "EntityName": "Workflow",
                "ColumnName": "WorkflowName"
            }, {
                "EntityName": "WorkInstruction",
                "ColumnName": "WorkInstructionName"
            }, {
                "EntityName": "UOM",
                "ColumnName": "UOMName"
            }, {
                "EntityName": "SamplingPlan",
                "ColumnName": "SamplingPlanName"
            }, {
                "EntityName": "Specification",
                "ColumnName": "SpecificationName"
            }, {
                "EntityName": "Shift",
                "ColumnName": "ShiftName"
            }, {
                "EntityName": "DesignerHierarchy",
                "ColumnName": "DesignerHierarchyName"
            }, {
                "EntityName": "OperationQC",
                "ColumnName": "OperationName"
            }, {
                "EntityName": "ProcessDataSetQC",
                "ColumnName": "PdsName"
            }, {
                "EntityName": "YCRQC",
                "ColumnName": "YcrName"
            }, {
                "EntityName": "Bmr",
                "ColumnName": "BmrName"
            }, {
                "EntityName": "BmrQC",
                "ColumnName": "BmrName"
            }]
        };
        var FilterTableCols = {
            "cols": [{
                "ColumnName": "Entity Name",
                "BindingAttribute": "EntityName"
            }, {
                "ColumnName": "Column Name",
                "BindingAttribute": "ColumnName"
            }, {
                "ColumnName": "Word Starting With",
                "BindingAttribute": "WordStartingWith"
            }, {
                "ColumnName": "Word Contains",
                "BindingAttribute": "WordContains"
            }]
        };
        filterModel.setData({
            filterRows: FILTER_OBJECT,
            filterCols: FilterTableCols
        });
        filterTable.setModel(filterModel);
        filterTable.bindAggregation("columns", "/filterCols/cols", function(sId, oContext) {
            var textTV = new sap.ui.commons.TextField();
            var bindString = oContext.getProperty("BindingAttribute");
            if (bindString == "WordStartingWith" || bindString == "WordContains") textTV.setEditable(true);
            else textTV.setEditable(false);
            return new sap.ui.table.Column(sId, {
                label			: "{ColumnName}",
                template		: textTV.bindValue(bindString),
                sortProperty	: bindString,
                filterProperty	: bindString
            });
        });
        filterTable.bindRows("/filterRows/FilterObjects");
        var applyFilterButton = new sap.ui.commons.Button({
            text		: "Create And Apply Filter ",
            style		: sap.ui.commons.ButtonStyle.Accept,
            press		: applyFilter
        });
        var discardFilterButton = new sap.ui.commons.Button({
            text		: "Discard Filter",
            style		: sap.ui.commons.ButtonStyle.Accept,
            press		: discardFilter
        });
        var startWithCB = new sap.ui.commons.CheckBox({
            text	: "Word Start With Filter",
            checked	: true,
            change: function() {
                if (startWithCB.getChecked()) {
                    startWithCB.setText("Word Start With Filter Active");
                    containsCB.setChecked(false);
                }
            }
        });
        var containsCB = new sap.ui.commons.CheckBox({
            text		: "Word Contains Filter",
            checked		: false,
            change: function() {
                if (containsCB.getChecked()) {
                    containsCB.setText("Word Contains Filter Active");
                    startWithCB.setChecked(false);
                }
            }
        });
        function applyFilter() {
            FILTER = {};
            if (containsCB.getChecked() || startWithCB.getChecked()) {
                var filterJSONObject = filterTable.getModel().getJSON();
                console.log("filterRows=", JSON.parse(filterJSONObject));
                var filterAllObjects = JSON.parse(filterJSONObject).filterRows.FilterObjects;
                for (var filterIndex = 0; filterIndex < filterAllObjects.length; filterIndex++) {
                    var eachObj = filterAllObjects[filterIndex];
                    if (startWithCB.getChecked()) {
                        if (eachObj.WordStartingWith != null && eachObj.WordStartingWith != "") {
                            var value = eachObj.WordStartingWith + "%";
                            FILTER[eachObj.EntityName] = {
                                "ColumnName": eachObj.ColumnName,
                                "Value": value
                            };
                        }
                    } else {
                        if (eachObj.WordContains != null && eachObj.WordContains != "") {
                            var value1 = "%" + eachObj.WordContains + "%";
                            FILTER[eachObj.EntityName] = {
                                "ColumnName": eachObj.ColumnName,
                                "Value": value1
                            };
                        }
                    }
                }
                console.log("FILTER=" + JSON.stringify(FILTER));
                if (Object.keys(FILTER).length === 0) {
                    serverResponse.setText("Filter Object Not Created Successfully." + JSON.stringify(FILTER));
                } else {
                    serverResponse.setText("Filter Object Created Successfully" + JSON.stringify(FILTER));
                }
            } else {
                serverResponse.setText("Please Check One The Filter Type In The CheckBox.");
            }
        }

        function discardFilter() {
            if (Object.keys(FILTER).length === 0) {
                serverResponse.setText("Filter Object Not Available.");
            } else {
                FILTER = {};
                serverResponse.setText("Filter Object Discarded Successfully.");
            }
        }
        serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        serverResponseExport = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        pendingItemTitle = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H4
        });
        handleSelect = function(oEvent) {
            alert("Menu Event fired...");
        };
        var itemNameLabel = new sap.ui.commons.Label({
            text	: "Item Name:"
        });
        var itemSampleLabel = new sap.ui.commons.Label({
            text	: ""
        });
        var itemNameTF = new sap.ui.commons.TextField("ItemNameTF", {
            tooltip		: "Item Name",
            editable	: true,
            change: function() {
                itemNameFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.length > ValidationLimits.ATA_166_SAVE_AS_ITEM_LENGTH) mbox("ERROR", "Item Name", ValidationMessages.ATA_0091_SAVE_AS_ITEM_ERROR);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Item Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "Item Name", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Item Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else {
                    itemNameFlag = true;
                    this.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var itemRevisionLabel = new sap.ui.commons.Label({
            text	: "Item Revision:"
        });
        var itemRevisionTF = new sap.ui.commons.TextField("ItemRevisionTF", {
            tooltip		: "Item Revision",
            editable	: true,
            change		: function() {
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.length > ValidationLimits.ATA_144_DCS_DCS_TYPE_MAX_LENGTH) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0056_DCS_DCS_TYPE_MAX_ERROR);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        saveAsResponse = new sap.ui.commons.TextView("saveAsResponse", {
            tooltip	: "Results"
        });
        var itemNameBtn = new sap.ui.commons.Button({
            text	: "Save",
            style	: sap.ui.commons.ButtonStyle.Accept,
            press	: createSaveAs
        });
        var buttonClose = new sap.ui.commons.Button({
            text	: "Close",
            style	: sap.ui.commons.ButtonStyle.Accept,
            press	: closeDialog
        });
        initializeExport();
        initializeImport();
        initializeSaveAs();
        initializeFilter();
        function validationSaveAS(entityName) {
            var validation = false;
            if (entityName == "Bom" || entityName == "Part" || entityName == "Pbom") {
                if (itemNameTF.getValue().trim() != null && itemNameTF.getValue().trim() != "" && itemRevisionTF.getValue().trim() != null && itemRevisionTF.getValue().trim() != "") validation = true;
            } else {
                if (itemNameTF.getValue().trim() != null && itemNameTF.getValue().trim() != "") validation = true;
            }
            return validation;
        }

        function validationInputField() {
                if (itemNameTF.getValue().length > ValidationLimits.ATA_166_SAVE_AS_ITEM_LENGTH) {
                    mbox("ERROR", "Item Name", ValidationMessages.ATA_0091_SAVE_AS_ITEM_ERROR);
                    return false;
                } else if (!itemNameTF.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) {
                    mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    return false;
                } else if (itemNameTF.getValue().charAt("0") == " ") {
                    mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!itemNameTF.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) {
                    mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    return false;
                } else {
                    return true;
                }
            }
        function createSaveAs() {
                if (validationInputField()) {
                    var createJSONData = {};
                    if (entityName == "Bom" || entityName == "Part" || entityName == "Pbom") {
                        var objectkeyvalue = objectKeyGlobal.toString().split("__");
                        if (objectkeyvalue[0] != null && objectkeyvalue[0] != "" && objectkeyvalue[0] != entityName) {
                            if (validationSaveAS(entityName)) {
                                if (objectKeyGlobal != itemNameTF.getValue()) {
                                    createJSONData.EntityName = entityName;
                                    createJSONData.PrevKey = objectKeyGlobal;
                                    createJSONData.SessionUser = sessionUserId;
                                    createJSONData.KeyData = itemNameTF.getValue() + "__" + itemRevisionTF.getValue();
                                    createJSONData.schemaName 		= schemaPackName;
                                    createJSONData.cdsName 			= cdsName;
                                    $.ajax({
                                        type			: "POST",
                                        url				: "/" + schemaPackName + "/xsds/designer/SaveAsCreate.xsjs",
                                        contentType		: "application/json",
                                        data			: JSON.stringify(createJSONData),
                                        dataType		: "json",
                                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                        success			: function(response) {
                                            saveAsResponse.setText(JSON.stringify(response));
                                            refreshTreeNode(entityName);
                                        },
                                        error			: function(response) {
                                            console.log("Request Failed==>", response);
                                            if (response.responseText.indexOf('<html>') == -1) saveAsResponse.setText(JSON.stringify(response.responseText));
                                            else saveAsResponse.setText("Invalid Service Name");
                                        },
                                    });
                                } else saveAsResponse.setText("Please Change the Item Value");
                            } else saveAsResponse.setText("Please Enter the Valid Data");
                        } else {
                            saveAsResponse.setText("Please Check the Fields");
                        }
                    } else {
                        if (objectKeyGlobal != null && objectKeyGlobal != "" && objectKeyGlobal != entityName) {
                            if (entityName == "ApplicationUser" && itemNameTF.getValue().trim().length < 4) {
                                saveAsResponse.setText("Length Should Be Mininum 4 Characters");
                                return;
                            }
                            if (validationSaveAS(entityName)) {
                                if (objectKeyGlobal != itemNameTF.getValue()) {
                                    createJSONData.EntityName 	= entityName;
                                    createJSONData.PrevKey 		= objectKeyGlobal;
                                    createJSONData.SessionUser 	= sessionUserId;
                                    createJSONData.KeyData 		= itemNameTF.getValue();
                                    createJSONData.schemaName 	= schemaPackName;
                                    createJSONData.cdsName 		= cdsName;
                                    $.ajax({
                                        type			: "POST",
                                        url				: "/" + schemaPackName + "/xsds/designer/SaveAsCreate.xsjs",
                                        contentType		: "application/json",
                                        data			: JSON.stringify(createJSONData),
                                        dataType		: "json",
                                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                        success			: function(response) {
                                            saveAsResponse.setText(JSON.stringify(response));
                                            refreshTreeNode(entityName);
                                        },
                                        error			: function(response) {
                                            console.log("Request Failed==>", response);
                                            if (response.responseText.indexOf('<html>') == -1) saveAsResponse.setText(JSON.stringify(response.responseText));
                                            else saveAsResponse.setText("Invalid Service Name");
                                        },
                                    });
                                } else saveAsResponse.setText("Please Change the Item Value");
                            } else saveAsResponse.setText("Please Enter the Valid Data");
                        } else {
                            saveAsResponse.setText("Please Check the Fields");
                        }
                    }
                }
            }
        var handleExport = function(oEvent) {
            setExportComponents();
            serverResponseExport.setText("");
            exportDialog.open();
        };
        var handleImport = function(oEvent) {
            setImportComponents();
            serverResponse.setText("");
            importDialog.open();
        };
        var handleSaveAs = function(oEvent) {
            setSaveAsComponents();
            saveAsResponse.setText("");
            saveAsDialog.open();
             
        };
        var handleFilter = function(oEvent) {
            filterDialog.removeAllContent();
            filterLayout.removeAllRows();
            var oMLC_TV = new sap.ui.commons.layout.MatrixLayoutCell();
            oMLC_TV.setColSpan(2);
            oMLC_TV.addContent(filterTable);
            filterLayout.createRow(oMLC_TV);
            filterLayout.createRow(startWithCB, containsCB);
            filterLayout.createRow(applyFilterButton, discardFilterButton);
            var oMLC_TV1 = new sap.ui.commons.layout.MatrixLayoutCell();
            oMLC_TV1.setColSpan(2);
            oMLC_TV1.addContent(serverResponse);
            filterLayout.createRow(oMLC_TV1);
            filterDialog.addContent(filterLayout);
            filterDialog.open(); 
        };

        function setSaveAsComponents() {
            console.log("HI");
            console.log("HI", objectKeyGlobal);
            console.log("HI", entityName);
            saveAsDialog.removeAllContent();
            saveAsLayout.removeAllRows();
            saveAsLayout.createRow(itemNameLabel, itemNameTF);
            if (entityName == "Bom" || entityName == "Part" || entityName == "Pbom") {
                var objectkeyvalue = objectKeyGlobal.toString().split("__");
                itemNameTF.setValue(objectkeyvalue[0]);
                itemRevisionTF.setValue(objectkeyvalue[1]);
                saveAsLayout.createRow(itemRevisionLabel, itemRevisionTF, itemNameBtn);
            } else {
                itemNameTF.setValue(objectKeyGlobal);
                saveAsLayout.createRow(itemSampleLabel, itemNameBtn);
            }
            saveAsLayout.createRow(saveAsResponse);
            saveAsDialog.addContent(saveAsLayout);
        }

        function initializeSaveAs() {
            saveAsDialog = new sap.ui.commons.Dialog();
            saveAsDialog.setKeepInWindow(true);
            saveAsDialog.setTitle("Save As");
            saveAsDialog.setWidth("500px");
            saveAsDialog.setHeight("200px");
            saveAsDialog.setAutoClose(false);
            saveAsDialog.addButton(buttonClose);
            saveAsDialog.setModal(true);
        }

        function initializeFilter() {
                filterDialog = new sap.ui.commons.Dialog();
                filterDialog.setKeepInWindow(true);
                filterDialog.setTitle("Filter Designer Objects");
                filterDialog.setWidth("700px");
                filterDialog.setHeight("450px");
                filterDialog.setAutoClose(false);
                var buttonClose = new sap.ui.commons.Button({
                    text: "Close",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: closeDialog
                });
                filterDialog.addButton(buttonClose);
                filterDialog.setDefaultButton(buttonClose);
            }
        function initializeExport() {
                exportDialog = new sap.ui.commons.Dialog();
                exportDialog.setKeepInWindow(true);
                exportDialog.setTitle("Export Objects");
                exportDialog.setWidth("700px");
                exportDialog.setHeight("350px");

                function closeDialog(oControlEvent) {
                    oControlEvent.getSource().getParent().close();
                }
                exportDialog.setAutoClose(false);
                var buttonClose = new sap.ui.commons.Button({
                    text: "Close",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: closeDialog
                });
                exportDialog.addButton(buttonClose);
                exportDialog.setModal(true);
                exportDialog.setDefaultButton(buttonClose);
            }
        function initializeImport() {
                importDialog = new sap.ui.commons.Dialog();
                importDialog.setKeepInWindow(true);
                importDialog.setTitle("Import Objects");
                importDialog.setWidth("700px");
                importDialog.setHeight("450px");

                function closeDialog(oControlEvent) {
                    oControlEvent.getSource().getParent().close();
                }
                importDialog.setAutoClose(false);
                var buttonClose = new sap.ui.commons.Button({
                    text: "Close",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: closeDialog
                });
                importDialog.addButton(buttonClose);
                importDialog.setModal(true);
                importDialog.setDefaultButton(buttonClose);
            }
        function setImportComponents() {
                selectedImportIds = [];
                importDetailsJSONArray = [];
                importDialog.removeAllContent();
                importLayout.removeAllRows();
                oFileUploader = new sap.ui.commons.FileUploader({});
                buttonImport = new sap.ui.commons.Button({
                    text	: "Import Objects",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: processTextFile
                });
                fileUploadMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                fileUploadMLC.setColSpan(2);
                fileUploadMLC.addContent(oFileUploader);
                importLayout.createRow(fileUploadMLC, buttonImport);
                responseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                responseMLC.setColSpan(5);
                responseMLC.addContent(serverResponse);
                importLayout.createRow(responseMLC);
                pendingItemTitle.setText("Imported Object Details :");
                tableTitleMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                tableTitleMLC.setColSpan(5);
                tableTitleMLC.addContent(pendingItemTitle);
                importLayout.createRow(tableTitleMLC);
                importTableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                importTableMLC.setColSpan(5);
                var importDataTable = new sap.ui.table.DataTable({
                    visibleRowCount: 6,
                    selectionMode: sap.ui.table.SelectionMode.Multiple,
                    editable: false
                });
                importTableMLC.addContent(importDataTable);
                oControl = new sap.ui.commons.TextView().bindProperty("text", "DetailId");
                importDataTable.addColumn(new sap.ui.table.Column({
                    label: new sap.ui.commons.Label({
                        text	: "DetailId"
                    }),
                    template		: oControl,
                    sortProperty	: "DetailId",
                    filterProperty	: "DetailId"
                }));
                oControl = new sap.ui.commons.TextView().bindProperty("text", "ImportType");
                importDataTable.addColumn(new sap.ui.table.Column({
                    label: new sap.ui.commons.Label({
                        text		: "ImportType"
                    }),
                    template		: oControl,
                    sortProperty	: "ImportType",
                    filterProperty	: "ImportType"
                }));
                oControl = new sap.ui.commons.TextView().bindProperty("text", "RecordId");
                importDataTable.addColumn(new sap.ui.table.Column({
                    label			: new sap.ui.commons.Label({
                        text		: "RecordId"
                    }),
                    template		: oControl,
                    sortProperty	: "RecordId",
                    filterProperty	: "RecordId"
                }));
                oControl = new sap.ui.commons.TextView().bindProperty("text", "RecordType");
                importDataTable.addColumn(new sap.ui.table.Column({
                    label: new sap.ui.commons.Label({
                        text	: "RecordName"
                    }),
                    template: oControl,
                    sortProperty: "RecordType",
                    filterProperty: "RecordType"
                }));
                copyButton = new sap.ui.commons.Button({
                    text	: "Make a Copy",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: makeDuplicateCopy
                });
                replaceButton = new sap.ui.commons.Button({
                    text	: "Replace Object",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: replaceObject
                });
                skipButton = new sap.ui.commons.Button({
                    text	: "Skip Object",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: skipObject
                });
                importLayout.createRow(importTableMLC);
                importLayout.createRow(copyButton, replaceButton, skipButton);
                importDialog.addContent(importLayout);

                function makeDuplicateCopy() {
                    serverResponse.setText("");
                    if (selectedImportIds.length > 0) {
                        for (var outerIndex = 0; outerIndex < selectedImportIds.length; outerIndex++) {
                            for (var index = 0; index < importDetailsJSONArray.length; index++) {
                                console.log('importDetailsJSONArray[index].detailId-' + importDetailsJSONArray[index].detailId);
                                console.log('selectedImportIds[outerIndex]-' + selectedImportIds[outerIndex]);
                                if (parseInt(importDetailsJSONArray[index].detailId) == parseInt(selectedImportIds[outerIndex])) {
                                    detailId[0] = selectedImportIds[outerIndex];
                                    copyData = {};
                                    importDetailsJSONArray[index].object.importJobIdParam = selectedImportIds[outerIndex];
                                    importDetailsJSONArray[index].object.importOptionParam = "make_copy";
                                    innerEntityName = importDetailsJSONArray[index].entityType;
                                    copyData = importDetailsJSONArray[index];
                                    entityName = innerEntityName;
                                    switch (entityName) {
                                        case "ApplicationUser":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.UserId;
                                                break;
                                            }
                                        case "Bom":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.BomName + "__" + importDetailsJSONArray[index].object.BomRevision;
                                                break;
                                            }
                                        case "BomItem":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.BomItemName;
                                                break;
                                            }
                                        case "Pbom":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.PbomName + "__" + importDetailsJSONArray[index].object.PbomRevision;
                                                break;
                                            }
                                        case "PbomItem":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.PbomItemName;
                                                break;
                                            }
                                        case "Bmr":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.BmrName;
                                                break;
                                            }
                                        case "BmrItem":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.BmrItemName;
                                                break;
                                            }
                                        case "Configuration":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.ConfigurationName;
                                                break;
                                            }
                                        case "Certification":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.CertificationName;
                                                break;
                                            }
                                        case "CheckList":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.CheckListName;
                                                break;
                                            }
                                        case "Formula":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.FormulaName;
                                                break;
                                            }
                                        case "Customer":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.CustomerName;
                                                break;
                                            }
                                        case "Manufacturer":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.ManufacturerName;
                                                break;
                                            }
                                        case "Supplier":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.SupplierName;
                                                break;
                                            }
                                        case "Transporter":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.TransporterName;
                                                break;
                                            }
                                        case "DataCollectionSet":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.DataCollectionSetName;
                                                break;
                                            }
                                        case "Email":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.EmailName;
                                                break;
                                            }
                                        case "Equipment":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.EquipmentName;
                                                break;
                                            }
                                        case "EquipmentCategory":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.EquipmentCategoryName;
                                                break;
                                            }
                                        case "Factory":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.FactoryName;
                                                break;
                                            }
                                        case "Groups":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.GroupsName;
                                                break;
                                            }
                                        case "Industry":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.IndustryName;
                                                break;
                                            }
                                        case "Label":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.LabelName;
                                                break;
                                            }
                                        case "Operation":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.OperationName;
                                                break;
                                            }
                                        case "PageDetails":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.PageDetailsName;
                                                break;
                                            }
                                        case "Part":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.PartName + "__" + importDetailsJSONArray[index].object.PartRevision;
                                                break;
                                            }
                                        case "PackingMaterial":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.PackingMaterialName;
                                                break;
                                            }
                                        case "Prefix":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.PrefixName;
                                                break;
                                            }
                                        case "Privileges":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.PrivilegesName;
                                                break;
                                            }
                                        case "ProductionLine":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.ProductionLineName;
                                                break;
                                            }
                                        case "ReasonCodes":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.ReasonCodesName;
                                                break;
                                            }
                                        case "Roles":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.RolesName;
                                                break;
                                            }
                                        case "Rule":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.RuleName;
                                                break;
                                            }
                                        case "WorkCenter":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.WorkCenterName;
                                                break;
                                            }
                                        case "Workflow":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.WorkflowName;
                                                break;
                                            }
                                        case "WorkflowDetails":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.WorkflowName;
                                                break;
                                            }
                                        case "WorkflowStep":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.WorkflowNameParam.WorkflowName;
                                                break;
                                            }
                                        case "WorkInstruction":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.WorkInstructionName;
                                                break;
                                            }
                                        case "UOM":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.UOMName;
                                                break;
                                            }
                                        case "SamplingPlan":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.SamplingPlanName;
                                                break;
                                            }
                                        case "Specification":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.SpecificationName;
                                                break;
                                            }
                                        case "Shift":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.ShiftName;
                                                break;
                                            }
                                        case "EProcedure":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.EProcedureName;
                                                break;
                                            }
                                        case "DesignerHierarchy":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.DesignerHierarchyName;
                                                break;
                                            }
                                        case "OperationQC":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.OperationName;
                                                break;
                                            }
                                        case "ProcessDataSetQC":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.PdsName;
                                                break;
                                            }
                                        case "YCRQC":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.YcrName;
                                                break;
                                            }
                                        case "Bmr":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.BmrName;
                                                break;
                                            }
                                        case "BmrQC":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.BmrName;
                                                break;
                                            }
                                        case "LineClearanceCheck":
                                            {
                                                objectKeyGlobal = importDetailsJSONArray[index].object.LccName;
                                                break;
                                            }
                                        default:
                                            break;
                                    }
                                    saveAsResponseImport.setText("");
                                    setSaveAsComponentsImport();
                                }
                            }
                        }
                        selectedImportIds = [];
                        importDataTable.clearSelection();
                    } else serverResponse.setText("Please Select the Fields");
                }
                var itemNameLabelImport = new sap.ui.commons.Label({
                    text	: "Item Name:"
                });
                var itemSampleLabelImport = new sap.ui.commons.Label({
                    text	: ""
                });
                var itemNameTFImport = new sap.ui.commons.TextField({
                    tooltip		: "Item Name",
                    editable	: true,
                    change		: function() {
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_144_DCS_DCS_TYPE_MAX_LENGTH) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0056_DCS_DCS_TYPE_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0016_EMPTY);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                        }
                    }
                });
                var itemRevisionLabelImport = new sap.ui.commons.Label({
                    text	: "Item Revision:"
                });
                var itemRevisionTFImport = new sap.ui.commons.TextField({
                    tooltip		: "Item Revision",
                    editable	: true,
                    change		: function() {
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_144_DCS_DCS_TYPE_MAX_LENGTH) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0056_DCS_DCS_TYPE_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0016_EMPTY);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                        }
                    }
                });
                var saveAsResponseImport = new sap.ui.commons.TextView({
                    tooltip: "Results"
                });
                var itemNameBtnImport = new sap.ui.commons.Button({
                    text	: "Save",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: createSaveAsImport
                });
                var buttonCloseImport = new sap.ui.commons.Button({
                    text	: "Close",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: closeDialog
                });

                function validationInputFieldMakeAcopy() {
                        if (itemNameTFImport.getValue().length > ValidationLimits.ATA_166_SAVE_AS_ITEM_LENGTH) {
                            mbox("ERROR", "Item Name", ValidationMessages.ATA_0091_SAVE_AS_ITEM_ERROR);
                            return false;
                        } else if (!itemNameTFImport.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) {
                            mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                            return false;
                        } else if (itemNameTFImport.getValue().charAt("0") == " ") {
                            mbox("ERROR", "Dsc Type", ValidationMessages.ATA_0016_EMPTY);
                            return false;
                        } else if (!itemNameTFImport.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) {
                            mbox("ERROR", "Dsc Type", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                            return false;
                        } else {
                            return true;
                        }
                    }
                function initializeSaveAsImport() {
                        saveAsDialogImport = new sap.ui.commons.Dialog();
                        saveAsDialogImport.setKeepInWindow(true);
                        saveAsDialogImport.setTitle("Save As");
                        saveAsDialogImport.setWidth("500px");
                        saveAsDialogImport.setHeight("200px");
                        saveAsDialogImport.setAutoClose(false);
                        saveAsDialogImport.addButton(buttonCloseImport);
                        saveAsDialogImport.setModal(true)
                    }
                function setSaveAsComponentsImport() {
                        saveAsDialogImport.removeAllContent();
                        saveAsLayoutImport.removeAllRows();
                        saveAsLayoutImport.createRow(itemNameLabelImport, itemNameTFImport);
                        if (entityName == "Bom" || entityName == "Part" || entityName == "Pbom") {
                            var objectkeyvalue = objectKeyGlobal.toString().split("__");
                            itemNameTFImport.setValue(objectkeyvalue[0]);
                            itemRevisionTFImport.setValue(objectkeyvalue[1]);
                            saveAsLayoutImport.createRow(itemRevisionLabelImport, itemRevisionTFImport, itemNameBtnImport);
                        } else {
                            itemNameTFImport.setValue(objectKeyGlobal);
                            saveAsLayoutImport.createRow(itemSampleLabelImport, itemNameBtnImport);
                        }
                        saveAsLayoutImport.createRow(saveAsResponseImport);
                        saveAsDialogImport.addContent(saveAsLayoutImport);
                        saveAsDialogImport.open();
                    }
                function validationSaveASImport(entityName) {
                        var validation = false;
                        if (entityName == "Bom" || entityName == "Part" || entityName == "Pbom") {
                            if (itemNameTFImport.getValue().trim() != null && itemNameTFImport.getValue().trim() != "" && itemRevisionTFImport.getValue().trim() != null && itemRevisionTFImport.getValue().trim() != "") validation = true;
                        } else {
                            if (itemNameTFImport.getValue().trim() != null && itemNameTFImport.getValue().trim() != "") validation = true;
                        }
                        return validation;
                    }
                function createSaveAsImport() {
                        if (validationInputFieldMakeAcopy()) {
                            console.log("Ok");
                            var createJSONData = {};
                            if (entityName == "WorkflowDetails" || entityName == "WorkflowStep") {
                                createJSONData.EntityName 		= entityName;
                                createJSONData.PrevKey 			= objectKeyGlobal;
                                createJSONData.SessionUser 		= sessionUserId;
                                createJSONData.KeyData 			= itemNameTFImport.getValue();
                                createJSONData.schemaName 		= schemaPackName;
                                createJSONData.cdsName 			= cdsName;
                                $.ajax({
                                    type			: "POST",
                                    url				: "/" + schemaPackName + "/xsds/designer/SaveAsCreate.xsjs",
                                    contentType		: "application/json",
                                    data			: JSON.stringify(createJSONData),
                                    dataType		: "json",
                                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                    success			: function(response) {
                                        saveAsResponseImport.setText(JSON.stringify(response));
                                        refreshTreeNode(entityName);
                                        ImportDuplicateCompletion();
                                    },
                                    error			: function(response) {
                                        console.log("Request Failed==>", response);
                                        if (response.responseText.indexOf('<html>') == -1) saveAsResponseImport.setText(JSON.stringify(response.responseText));
                                        else saveAsResponseImport.setText("Invalid Service Name");
                                    },
                                });
                            }
                            if (entityName == "Bom" || entityName == "Part" || entityName == "Pbom") {
                                var objectkeyvalue = objectKeyGlobal.toString().split("__");
                                if (objectkeyvalue[0] != null && objectkeyvalue[0] != "" && objectkeyvalue[0] != entityName) {
                                    if (validationSaveASImport(entityName)) {
                                        if (objectKeyGlobal != itemNameTFImport.getValue()) {
                                            createJSONData.EntityName 		= entityName;
                                            createJSONData.PrevKey 			= objectKeyGlobal;
                                            createJSONData.SessionUser 		= sessionUserId;
                                            createJSONData.schemaName 		= schemaPackName;
                                            createJSONData.cdsName 			= cdsName;
                                            createJSONData.KeyData = itemNameTFImport.getValue() + "__" + itemRevisionTFImport.getValue();
                                            $.ajax({
                                                type			: "POST",
                                                url				: "/" + schemaPackName + "/xsds/designer/SaveAsCreate.xsjs",
                                                contentType		: "application/json",
                                                data			: JSON.stringify(createJSONData),
                                                dataType		: "json",
                                                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                                complete		: function(data) { sap.ui.core.BusyIndicator.hide();},
                                                success			: function(response) {
                                                    saveAsResponseImport.setText(JSON.stringify(response));
                                                    refreshTreeNode(entityName);
                                                    ImportDuplicateCompletion();
                                                },
                                                error			: function(response) {
                                                    console.log("Request Failed==>", response);
                                                    if (response.responseText.indexOf('<html>') == -1) saveAsResponseImport.setText(JSON.stringify(response.responseText));
                                                    else saveAsResponseImport.setText("Invalid Service Name");
                                                },
                                            });
                                        } else saveAsResponseImport.setText("Please Change the Item Value");
                                    } else saveAsResponseImport.setText("Please Enter Valid Data");
                                } else {
                                    saveAsResponseImport.setText("Please Check the Fields");
                                }
                            } else {
                                if (objectKeyGlobal != null && objectKeyGlobal != "" && objectKeyGlobal != entityName) {
                                    if (entityName == "ApplicationUser" && itemNameTFImport.getValue().trim().length < 4) {
                                        saveAsResponseImport.setText("Length Should Be Mininum 4 Characters");
                                        return;
                                    }
                                    if (validationSaveASImport(entityName)) {
                                        if (objectKeyGlobal != itemNameTFImport.getValue()) {
                                            createJSONData.EntityName 		= entityName;
                                            createJSONData.PrevKey 			= objectKeyGlobal;
                                            createJSONData.SessionUser		= sessionUserId;
                                            createJSONData.KeyData 			= itemNameTFImport.getValue();
                                            createJSONData.schemaName 		= schemaPackName;
                                            createJSONData.cdsName 			= cdsName;
                                            $.ajax({
                                                type			: "POST",
                                                url				: "/" + schemaPackName + "/xsds/designer/SaveAsCreate.xsjs",
                                                contentType		: "application/json",
                                                data			: JSON.stringify(createJSONData),
                                                dataType		: "json",
                                                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                                success			: function(response) {
                                                    saveAsResponseImport.setText(JSON.stringify(response));
                                                    refreshTreeNode(entityName);
                                                    ImportDuplicateCompletion();
                                                },
                                                error			: function(response) {
                                                    console.log("Request Failed==>", response);
                                                    if (response.responseText.indexOf('<html>') == -1) saveAsResponseImport.setText(JSON.stringify(response.responseText));
                                                    else saveAsResponseImport.setText("Invalid Service Name");
                                                },
                                            });
                                        } else saveAsResponseImport.setText("Please Change the Item Value");
                                    } else saveAsResponseImport.setText("Please Enter Valid Data");
                                } else {
                                    saveAsResponseImport.setText("Please Check the Fields");
                                }
                            }
                        }
                    }
                function ImportDuplicateCompletion() {
                        console.log("hi", detailId[0]);
                        var createJSONFinishData 			= {};
                        createJSONFinishData.DetailId 		= detailId[0];
                        createJSONFinishData.Status 		= "DUPLICATE_COPY";        		                        
                        createJSONFinishData.Action 		= "updateImport";
                        createJSONFinishData.schemaName 	= schemaPackName;
                        createJSONFinishData.cdsName 		= cdsName;
                        $.ajax({
                            type			: "POST",
                            url				: "/" + schemaPackName + "/xsds/designer/ImportService.xsjs",
                            contentType		: "application/json",
                            data			: JSON.stringify(createJSONFinishData),
                            dataType		: "json",
                            beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                            complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                            success			: function(finalvalue) {
                                serverResponse.setText("EXPORT Completed ID" + finalvalue);
                                refreshTable();
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) serverResponse.setText("Invalid Service Name");
                                else serverResponse.setText("Invalid Service Name");
                            }
                        });
                    }
                   
                function refreshTable() {
                        var viewFilterData 				= {};
                        viewFilterData.EntityName 		= "ImportDetails";
                        viewFilterData.Condition 		= [{
                            ColumnName	: "ImportHeaderRef.ImportJobId",
                            Value		: importJobId
                        }];
                        viewFilterData.OrderBy 			= [{
                            ColumnName	: "DetailId",
                            Desc		: false
                        }];
                        viewFilterData.schemaName 	= schemaPackName;
                        viewFilterData.cdsName 		= cdsName;
                        $.ajax({
                            type			: "POST",
                            url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                            contentType		: "application/json",
                            data			: JSON.stringify(viewFilterData),
                            dataType		: "json",
                            beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                            complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                            success: function(tableValue) {
                                importModel.setData({
                                    importRows: tableValue
                                });
                                importDataTable.setModel(importModel);
                                importDataTable.bindRows("/importRows");
                            }
                        });
                    }
                function replaceObject() {
                        serverResponse.setText("");
                        if (selectedImportIds.length > 0) {
                            for (var outerIndex = 0; outerIndex < selectedImportIds.length; outerIndex++) {
                                for (var index = 0; index < importDetailsJSONArray.length; index++) {
                                    if (importDetailsJSONArray[index].detailId == selectedImportIds[outerIndex]) {
                                        var DetailId = [];
                                        DetailId[DetailId.length] = importDetailsJSONArray[index].detailId;
                                        var entityObj = importDetailsJSONArray[index].object;
                                        var entityType = importDetailsJSONArray[index].entityType;
                                        var createJSONData = {};
                                        switch (entityType) {
                                            case "ApplicationUser":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.KeyData = {
                                                        UserId: entityObj.UserId
                                                    };
                                                    createJSONData.JSONEntityData = entityObj;
                                                    break;
                                                }
                                            case "Bom":
                                                {
                                                    createJSONData.KeyData = {
                                                        BomName: entityObj.BomName,
                                                        BomRevision: entityObj.BomRevision
                                                    };
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    break;
                                                }
                                            case "BomItem":
                                                {
                                                    console.log("entityObj", entityObj);
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        BomItemName: entityObj.BomItemName
                                                    };
                                                    break;
                                                }
                                            case "Pbom":
                                                {
                                                    createJSONData.KeyData = {
                                                        PbomName: entityObj.PbomName,
                                                        PbomRevision: entityObj.PbomRevision
                                                    };
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    break;
                                                }
                                            case "PbomItem":
                                                {
                                                    console.log("entityObj", entityObj);
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        PbomItemName: entityObj.PbomItemName
                                                    };
                                                    break;
                                                }
                                            case "Bmr":
                                                {
                                                    console.log("entityObj", entityObj);
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        BmrName: entityObj.BmrName
                                                    };
                                                    break;
                                                }
                                            case "BmrItem":
                                                {
                                                    console.log("entityObj", entityObj);
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        BmrItemName: entityObj.BmrItemName
                                                    };
                                                    break;
                                                }
                                            case "Configuration":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        ConfigurationName: entityObj.ConfigurationName
                                                    };
                                                    break;
                                                }
                                            case "Certification":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        CertificationName: entityObj.CertificationName
                                                    };
                                                    break;
                                                }
                                            case "CheckList":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        CheckListName: entityObj.CheckListName
                                                    };
                                                    break;
                                                }
                                            case "Formula":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        FormulaName: entityObj.FormulaName,
                                                    };
                                                    break;
                                                }
                                            case "Customer":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        CustomerName: entityObj.CustomerName,
                                                        AddressType: entityObj.AddressType
                                                    };
                                                    break;
                                                }
                                            case "Manufacturer":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        ManufacturerName: entityObj.ManufacturerName,
                                                        AddressType: entityObj.AddressType
                                                    };
                                                    break;
                                                }
                                            case "Supplier":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        SupplierName: entityObj.SupplierName,
                                                        AddressType: entityObj.AddressType
                                                    };
                                                    break;
                                                }
                                            case "Transporter":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        TransporterName: entityObj.TransporterName,
                                                        AddressType: entityObj.AddressType
                                                    };
                                                    break;
                                                }
                                            case "DataCollectionSet":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        DcsName: entityObj.DcsName
                                                    };
                                                    break;
                                                }
                                            case "ProcessDataSet":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        PdsName: entityObj.PdsName
                                                    };
                                                    break;
                                                }
                                            case "Abbreviation":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        AbbreviationName: entityObj.AbbreviationName
                                                    };
                                                    break;
                                                }
                                            case "YCR":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        YcrName: entityObj.YcrName
                                                    };
                                                    break;
                                                }
                                            case "LineClearanceCheck":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        LccName: entityObj.LccName
                                                    };
                                                    break;
                                                }
                                            case "Email":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        EmailName: entityObj.EmailName
                                                    };
                                                    break;
                                                }
                                            case "Equipment":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        EquipmentName: entityObj.EquipmentName
                                                    };
                                                    break;
                                                }
                                            case "EquipmentCategory":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        EquipmentCategoryName: entityObj.EquipmentCategoryName
                                                    };
                                                    break;
                                                }
                                            case "Factory":
                                                {
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        FactoryName: entityObj.FactoryName
                                                    };
                                                    break;
                                                }
                                            case "Groups":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        GroupName: entityObj.GroupName
                                                    };
                                                    break;
                                                }
                                            case "Industry":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        IndustryName: entityObj.IndustryName
                                                    };
                                                    break;
                                                }
                                            case "Label":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        LabelName: entityObj.LabelName
                                                    };
                                                    break;
                                                }
                                            case "Operation":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        OperationName: entityObj.OperationName
                                                    };
                                                    break;
                                                }
                                            case "PageDetails":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        PageDetailsName: entityObj.PageDetailsName
                                                    };
                                                    break;
                                                }
                                            case "Part":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        PartName: entityObj.PartName,
                                                        PartRevision: entityObj.PartRevision
                                                    };
                                                    break;
                                                }
                                            case "PackingMaterial":
                                                {
                                                    console.log("entityObj", entityObj);
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        PackingMaterialName: entityObj.PackingMaterialName
                                                    };
                                                    break;
                                                }
                                            case "Prefix":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        PrefixName: entityObj.PrefixName
                                                    };
                                                    break;
                                                }
                                            case "Privileges":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        PrivilegesName: entityObj.PrivilegesName
                                                    };
                                                    break;
                                                }
                                            case "ProductionLine":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        ProductionLineName: entityObj.ProductionLineName
                                                    };
                                                    break;
                                                }
                                            case "ReasonCodes":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        ReasonCodesName: entityObj.ReasonCodesName,
                                                        Operations: entityObj.Operations
                                                    };
                                                    break;
                                                }
                                            case "Roles":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        RolesName: entityObj.RolesName
                                                    };
                                                    break;
                                                }
                                            case "Rule":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        RuleName: entityObj.RuleName
                                                    };
                                                    break;
                                                }
                                            case "WorkCenter":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        WorkCenterName: entityObj.WorkCenterName
                                                    };
                                                    break;
                                                }
                                            case "Workflow":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        WorkflowName: entityObj.WorkflowName
                                                    };
                                                    break;
                                                }
                                            case "WorkInstruction":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        WorkInstructionName: entityObj.WorkInstructionName
                                                    };
                                                    break;
                                                }
                                            case "UOM":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        UOMName: entityObj.UOMName
                                                    };
                                                    break;
                                                }
                                            case "SamplingPlan":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        SamplingPlanName: entityObj.SamplingPlanName
                                                    };
                                                    break;
                                                }
                                            case "Specification":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        SpecificationName: entityObj.SpecificationName
                                                    };
                                                    break;
                                                }
                                            case "Shift":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        ShiftName: entityObj.ShiftName
                                                    };
                                                    break;
                                                }
                                            case "EProcedure":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        EProcedureName: entityObj.EProcedureName
                                                    };
                                                    break;
                                                }
                                            case "DesignerHierarchy":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        DesignerHierarchyName: entityObj.DesignerHierarchyName
                                                    };
                                                    break;
                                                }
                                            case "OperationQC":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        OperationName: entityObj.OperationName
                                                    };
                                                    break;
                                                }
                                            case "ProcessDataSetQC":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        PdsName: entityObj.PdsName
                                                    };
                                                    break;
                                                }
                                            case "ProcessDataSetQC":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        PdsName: entityObj.PdsName
                                                    };
                                                    break;
                                                }
                                            case "YCRQC":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        YcrName: entityObj.YcrName
                                                    };
                                                    break;
                                                }
                                            case "Bmr":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        YcrName: entityObj.BmrName
                                                    };
                                                    break;
                                                }
                                            case "BmrQC":
                                                {
                                                    createJSONData.EntityName = entityType;
                                                    createJSONData.SessionUser = sessionUserId;
                                                    createJSONData.JSONEntityData = entityObj;
                                                    createJSONData.KeyData = {
                                                        YcrName: entityObj.BmrName
                                                    };
                                                    break;
                                                }
                                            default:
                                                console.log("This object does not match with any valid entity types");
                                                break;
                                        }
                                        createJSONData.DetailId = DetailId;
                                        createJSONData.schemaName 	= schemaPackName;
                                        createJSONData.cdsName 		= cdsName;
                                        console.log("DetailId", DetailId);
                                        $.ajax({
                                            type			: "POST",
                                            url				: "/" + schemaPackName + "/xsds/designer/ReplaceServiceImport.xsjs",
                                            contentType		: "application/json",
                                            data			: JSON.stringify(createJSONData),
                                            dataType		: "json",
                                            beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                            complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                            success			: function(responseValue) {
                                                serverResponse.setText(JSON.stringify(responseValue));
                                                refreshTable();
                                            },
                                            error: function(response) {
                                                console.log("Request Failed==>", response);
                                                if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                                                else serverResponse.setText("Invalid Service Name");
                                            },
                                        });
                                    }
                                }
                            }
                            selectedImportIds = [];
                            importDataTable.clearSelection();
                        } else serverResponse.setText("Please Select the Fields");
                    }
                function skipObject() {
                        serverResponse.setText("");
                        if (selectedImportIds.length > 0) {
                            var skipData = {};
                            skipData.detailIdList = selectedImportIds;
                            skipData.Status = "SKIPPED";
                            skipData.Projection = {
                                ApplicationAttribute: true,
                                UserAttribute: true,
                                ColumnEditType: true
                            };
                            var createJSONFinishData 			= {};
                            createJSONFinishData.JSONEntityData = skipData;
                            createJSONFinishData.Action 		= "skipImportHeader";
                            createJSONFinishData.schemaName 	= schemaPackName;
                            createJSONFinishData.cdsName 		= cdsName;
                            $.ajax({
                                type			: "POST",
                                url				: "/" + schemaPackName + "/xsds/designer/ImportandExportService.xsjs",
                                contentType		: "application/json",
                                data			: JSON.stringify(createJSONFinishData),
                                dataType		: "json",
                                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                success			: function(finalvalue) {
                                    serverResponse.setText("Select ID"
                                        
                                        + skipData.detailIdList + "Skipped Successfully");
                                    var viewFilterData 				= {};
                                    viewFilterData.EntityName 		= "ImportDetails";
                                    viewFilterData.Condition 		= [{
                                        ColumnName	: "ImportHeaderRef.ImportJobId",
                                        Value		: finalvalue
                                    }];
                                    viewFilterData.schemaName 		= schemaPackName;
                                    viewFilterData.cdsName 			= cdsName;
                                    $.ajax({
                                        type			: "POST",
                                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                        contentType		: "application/json",
                                        data			: JSON.stringify(viewFilterData),
                                        dataType		: "json",
                                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                        success			: function(tableValue) {
                                            importModel.setData({
                                                importRows: tableValue
                                            });
                                            importDataTable.setModel(importModel);
                                            importDataTable.bindRows("/importRows");
                                        }
                                    });
                                },
                                error			: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) serverResponse.setText("Invalid Service Name");
                                    else serverResponse.setText("Invalid Service Name");
                                }
                            });
                            selectedImportIds = [];
                            importDataTable.clearSelection();
                            serverResponse.setText("Skipping Objects completed.");
                        } else {
                            serverResponse.setText("Please Select Rows To Be Skipped.");
                        }
                    }
                function processTextFile() {
                    serverResponse.setText("Importing Objects started...");
                    initializeSaveAsImport();
                    var fileToLoad = oFileUploader.oFileUpload.files[0];
                    if (fileToLoad !== undefined) {
                        name 		= fileToLoad.name;
                        type 		= fileToLoad.type;
                        var reader 	= new FileReader();
                        reader.onload = function(fileLoadedEvent) {
                            var textFromFileLoaded = fileLoadedEvent.target.result;
                            data 	= JSON.parse(textFromFileLoaded);
                            headerData 					= {};
                            headerData.allObjectsArray 	= data;
                            headerData.SessionUserId 	= sessionUserId;
                            headerData.Action 			= "addImport";
                            headerData.schemaName 		= schemaPackName;
                            headerData.cdsName 			= cdsName;
                            $.ajax({
                                type			: "POST",
                                url				: "/" + schemaPackName + "/xsds/designer/ImportService.xsjs",
                                contentType		: "application/json",
                                data			: JSON.stringify(headerData),
                                dataType		: "json",
                                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                success			: function(response) {
                                    console.log("response", response);
                                    for (var i = 0; i < response.length; i++) {
                                        console.log("sa", response[i].importJobId);
                                        importJobId = response[i].importJobId;
                                        importDetailsJSONArray[importDetailsJSONArray.length] = response[i];
                                    }
                                    serverResponse.setText("Importing Objects Completed...");
                                    var viewData 				= {};
                                    viewData.EntityName 		= "ImportDetails";
                                    viewData.Condition 			= [{
                                        ColumnName	: "ImportHeaderRef.ImportJobId",
                                        Value		: importJobId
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
                                            importModel.setData({
                                                importRows: data
                                            });
                                            importDataTable.setModel(importModel);
                                            importDataTable.bindRows("/importRows");
                                        }
                                    });
                                    importDataTable.attachRowSelect(function(event) {
                                        var selectedRow 	= event.getParameter("rowContext");
                                        importDetailId 		= importModel.getProperty("DetailId", selectedRow);
                                        var importType 		= importModel.getProperty("ImportType", selectedRow);
                                        console.log("importDetailId-" + importDetailId);
                                        if (importType == "PENDING_DECISION") {
                                            if (importDetailId != null && selectedImportIds.indexOf(importDetailId) == -1) {
                                                selectedImportIds[selectedImportIds.length] = parseInt(importDetailId);
                                            }
                                        }
                                    });
                                },
                            });
                        };
                        reader.readAsText(fileToLoad, "UTF-8");
                    } else {
                        serverResponse.setText("Please Select The File To Import.");
                    }
                }
            }
        function uploadExportedFile(urlString, exportedFile) {
                var csrf;
                $.ajax({
                    url: capaService,
                    type: "GET",
                    headers: {
                        "X-CSRF-Token": "Fetch"
                    },
                    error: function(XMLHttpRequest, textStatus, errorThrown) {
                        alert(XMLHttpRequest.responseText);
                    },
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data, textStatus, jqXHR) {
                        csrf = jqXHR.getResponseHeader("X-CSRF-Token");
                        $.ajax({
                            url: urlString,
                            type: "PUT",
                            processData: false,
                            data: exportedFile,
                            headers: {
                                "X-CSRF-Token": csrf
                            },
                            error: function(XMLHttpRequest, textStatus, errorThrown) {
                                alert(XMLHttpRequest.responseText);
                            },
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function() {
                                console.log("Exporting Objects completed and file saved in DB.");
                            }
                        });
                    }
                });
            }
        function setExportComponents() {
            exportDialog.removeAllContent();
            exportLayout.removeAllRows();
            entityListBox = new sap.ui.commons.ListBox({
                select: handleEntity
            });
            entityListBox.setWidth("160px");
            entityListBox.setHeight("205px");
            entityListBox.scrollToIndex(1);
            entityListBox.setAllowMultiSelect(true);
            objectsListBox = new sap.ui.commons.ListBox({
                select: handleObject
            });
            objectsListBox.setWidth("160px");
            objectsListBox.setHeight("205px");
            objectsListBox.scrollToIndex(1);
            objectsListBox.setAllowMultiSelect(true);
            entityListBox.removeAllItems();
            objectsListBox.removeAllItems();
            var entityTemplate = new sap.ui.core.ListItem();
            entityTemplate.bindProperty("text", "TableName");
            var objectTemplate = new sap.ui.core.ListItem();
            objectTemplate.bindProperty("text", "MemberName");
            exportLayout.createRow(entityListBox, objectsListBox);
            var viewFilterData = {};
            var entityItemModel = new sap.ui.model.json.JSONModel();
            viewFilterData.EntityName = "Table";
            viewFilterData.Condition = [{
                ColumnName: "TableType",
                Value: ["1", /*"2", "3", "7", "8"*/ ]
            }];
            viewFilterData.Projection = {
                TableName: true
            };
            viewFilterData.OrderBy = [{
                ColumnName: "TableName",
                Desc: false
            }];
            viewFilterData.schemaName 		= schemaPackName;
            viewFilterData.cdsName 			= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewFilterData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(tableValue) {
                    entityItemModel.setData({
                        memberRows	: tableValue
                    });
                    entityListBox.setModel(entityItemModel);
                    entityListBox.bindAggregation("items", "/memberRows", entityTemplate);
                },
                error: function(response) {
                    if (response.responseText.indexOf('<html>') == -1) serverResponseExport.setText("Invalid Service Name");
                    else serverResponseExport.setText("Invalid Service Name");
                },
            });
            entityName = null;
            allObjectsArray = [];

            function handleEntity() {
                objectsListBox.removeAllItems();
                entityName 		= entityListBox.getSelectedItem().getText();
                entityArray 	= entityName.split("(");
                entityName 		= entityArray[0];
                objectItemModel = new sap.ui.model.json.JSONModel();
                var viewFilterData = {};
                getEntityvalue(entityName, viewFilterData);
                serverResponseExport.setText("");
                viewFilterData.schemaName 		= schemaPackName;
                viewFilterData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewFilterData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(tableValue) {
                        if (entityName === "Bom" || entityName === "Pbom" || entityName === "Part" || entityName === "Customer" || entityName === "Manufacturer" || entityName === "Supplier" || entityName === "Transporter") {
                            for (var i = 0; i < tableValue.length; i++) {
                                var addItem = tableValue[i].MemberName + "__" + tableValue[i].MemberValue;
                                console.log("add Result", addItem);
                                objectsListBox.addItem(new sap.ui.core.ListItem({
                                    text: addItem.toString()
                                }));
                            }
                        } else {
                            for (var i = 0; i < tableValue.length; i++) {
                                var addItem = tableValue[i].MemberName;
                                console.log("add", addItem);
                                objectsListBox.addItem(new sap.ui.core.ListItem({
                                    text: addItem.toString()
                                }));
                            }
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponseExport.setText("Invalid Service Name");
                        else serverResponseExport.setText("Invalid Service Name");
                    },
                });
            }

            function squash(arr) {
                var tmp = [];
                for (var i = 0; i < arr.length; i++) {
                    if (tmp.indexOf(arr[i]) == -1) {
                        tmp.push(arr[i]);
                    }
                }
                return tmp.length;
            }

            function handleObject() {
                    a = [];
                    b = {};
                    var selectedItems = objectsListBox.getSelectedItems();
                    objectName = selectedItems[selectedItems.length - 1].getText();
                    allObjectsArray[allObjectsArray.length] = entityName + "," + objectName;
                    serverResponseExport.setText('No of Objects added in Export List-' + squash(allObjectsArray));
                }
            function startExportProcess() {
                if (allObjectsArray.length > 0) {
                    serverResponseExport.setText("Exporting Objects...");
                    headerData = {};
                    headerData.allObjectsArray = allObjectsArray;
                    headerData.SessionUserId = sessionUserId;
                    headerData.Action = "addImportandExportHeader";
                    headerData.schemaName 		= schemaPackName;
                    headerData.cdsName 			= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/ExportService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(headerData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            serverResponseExport.setText("Objects Exported Successfully");
                            var textFileAsBlob = new Blob(
                                [response], {
                                    type	: 'text/plain'
                                });
                            var d = new Date();
                            var fileNameToSaveAs = "Export_" + d.getDate() + ' ' + parseInt(d.getMonth() + 1) + ' ' + d.getFullYear() + ' ' + d.getHours() + ' ' + d.getMinutes() + ' ' + d.getMilliseconds() + ".txt";
                            var ie = navigator.userAgent.match(/MSIE\s([\d.]+)/),
                                ie11 = navigator.userAgent.match(/Trident\/7.0/) && navigator.userAgent.match(/rv:11/),
                                ieVer = (ie ? ie[1] : (ie11 ? 11 : -1));
                            if (ie || ie11) {
                                window.navigator.msSaveBlob(textFileAsBlob, fileNameToSaveAs);
                            } else {
                                var downloadLink = document.createElement("a");
                                downloadLink.download = fileNameToSaveAs;
                                downloadLink.innerHTML = "Download File";
                                if (window.webkitURL != null) {
                                    downloadLink.href = window.webkitURL.createObjectURL(textFileAsBlob);
                                } else {
                                    downloadLink.href = window.URL.createObjectURL(textFileAsBlob);
                                    downloadLink.onclick = destroyClickedElement;
                                    downloadLink.style.display = "none";
                                    document.body.appendChild(downloadLink);
                                }
                                downloadLink.click();
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) serverResponseExport.setText(JSON.stringify(response.responseText));
                            else serverResponseExport.setText("Export Failed." + response);
                        }
                    });
                } else {
                    serverResponseExport.setText("Please Select The Objects To Export.");
                }
            }

            function destroyClickedElement(event) {
                document.body.removeChild(event.target);
            }
            var buttonExport = new sap.ui.commons.Button({
                text: "Export Objects",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: startExportProcess
            });
            exportLayout.createRow(buttonExport);
            exportLayout.createRow(serverResponseExport);
            exportDialog.addContent(exportLayout);
        }

        function closeDialog(oControlEvent) {
                oControlEvent.getSource().getParent().close();
            }
        mainMenuBar = new sap.ui.commons.MenuBar();
        var fileMenu = new sap.ui.commons.MenuItem({
            text	: "File"
        });
        mainMenuBar.addItem(fileMenu);
        var eidtMenu = new sap.ui.commons.MenuItem({
            text	: "Edit"
        });
        var viewMenu = new sap.ui.commons.MenuItem({
            text	: "View"
        });
        var createMenu = new sap.ui.commons.MenuItem({
            text	: "Create"
        });
        var helpMenu = new sap.ui.commons.MenuItem({
            text	: "Help"
        });
        mainMenuBar.addItem(helpMenu);
        var fileSubMenu = new sap.ui.commons.Menu("menu1");
        fileMenu.setSubmenu(fileSubMenu);
        var newMenuItem = new sap.ui.commons.MenuItem({
            text	: "Export"
        });
        fileSubMenu.addItem(newMenuItem);
        newMenuItem.attachSelect(handleExport);
        var deleteMenuItem = new sap.ui.commons.MenuItem({
            text	: "Import"
        });
        fileSubMenu.addItem(deleteMenuItem);
        deleteMenuItem.attachSelect(handleImport);
        var saveMenuItem = new sap.ui.commons.MenuItem({
            text	: "Save"
        });
        saveMenuItem.attachSelect(handleSelect);
        var saveAsMenuItem = new sap.ui.commons.MenuItem({
            text	: "Save As"
        });
        fileSubMenu.addItem(saveAsMenuItem);
        saveAsMenuItem.attachSelect(handleSaveAs);
        var filterMenuItem = new sap.ui.commons.MenuItem({
            text	: "Filter"
        });
        fileSubMenu.addItem(filterMenuItem);
        filterMenuItem.attachSelect(handleFilter);
        var showMenuItem = new sap.ui.commons.MenuItem({
            text	: "Show"
        });
        showMenuItem.attachSelect(handleSelect);
        var propertiesMenuItem = new sap.ui.commons.MenuItem({
            text		: "Properties",
            enabled		: false
        });
        propertiesMenuItem.attachSelect(handleSelect);
        var editSubMenu = new sap.ui.commons.Menu();
        eidtMenu.setSubmenu(editSubMenu);
        var generalMenuItem = new sap.ui.commons.MenuItem({
            text	: "General Data"
        });
        editSubMenu.addItem(generalMenuItem);
        generalMenuItem.attachSelect(handleSelect);
        var addressMenuItem = new sap.ui.commons.MenuItem({
            text	: "Address"
        });
        editSubMenu.addItem(addressMenuItem);
        addressMenuItem.attachSelect(handleSelect);
        var longTextMenuItem = new sap.ui.commons.MenuItem({
            text	: "Long Text"
        });
        editSubMenu.addItem(longTextMenuItem);
        longTextMenuItem.attachSelect(handleSelect);
        var confFileMenuItem = new sap.ui.commons.MenuItem({
            text	: "Confidential File"
        });
        editSubMenu.addItem(confFileMenuItem);
        confFileMenuItem.attachSelect(handleSelect);
        var createSubMenu = new sap.ui.commons.Menu();
        createMenu.setSubmenu(createSubMenu);
        var createTabMenuItem = new sap.ui.commons.MenuItem({
            text	: "Tab"
        });
        createSubMenu.addItem(createTabMenuItem);
        createTabMenuItem.attachSelect(handleSelect);
        var createPanelMenuItem = new sap.ui.commons.MenuItem({
            text	: "Panel"
        });
        createSubMenu.addItem(createPanelMenuItem);
        createPanelMenuItem.attachSelect(handleSelect);
        var helpSubMenu = new sap.ui.commons.Menu();
        helpMenu.setSubmenu(helpSubMenu);
        var helpSubMenuItem = new sap.ui.commons.MenuItem({
            text	: "Odata Help"
        });
        helpSubMenuItem.attachSelect(function navigateEntireToUrl(evt) {
            window.open("https://cal.sap.com", '_blank');
        });
        helpSubMenu.addItem(helpSubMenuItem);
        return mainMenuBar;
    }
});

function getEntityKey(data) {
    var resultArray = [];
    for (var index = 0; index < data.length; index++) {
        var result = "";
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

function getPartEntityKey(data) {
        var resultArray = [];
        for (var index = 0; index < data.length; index++) {
            var result = "";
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
function refreshTreeNode(entityName) {
        var viewData 				= {};
        viewData.EntityName			= entityName;
        viewData.schemaName 		= schemaPackName;
        viewData.cdsName 			= cdsName;
        switch (entityName) {
            case "ApplicationUser":
                {
                    viewData.Projection = {
                        UserId	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "UserId",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            var appUserModel = new sap.ui.model.json.JSONModel();
                            console.log("Result==>", response);
                            appUserModel.setData({
                                appUserRows: response
                            });
                            sap.ui.getCore().setModel(appUserModel, "appUserModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) saveAsResponse.setText(JSON.stringify(response.responseText));
                            else saveAsResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Bom":
                {
                    viewData.Projection = {
                        BomName		: true,
                        BomRevision	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "BomName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var bomModel 	= new sap.ui.model.json.JSONModel();
                            var modifiedBom = getEntityKey(data);
                            bomModel.setData({
                                bomRows: modifiedBom
                            });
                            sap.ui.getCore().setModel(bomModel, "bomModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "BomItem":
                {
                    viewData.Projection = {
                        BomItemName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "BomItemName",
                        Desc		: false
                    }];
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(viewData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(response) {
                            var bomItemModel = new sap.ui.model.json.JSONModel();
                            bomItemModel.setData({
                                bomItemRows	: response
                            });
                            sap.ui.getCore().setModel(bomItemModel, "bomItemModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Pbom":
                {
                    viewData.Projection = {
                        PbomName		: true,
                        PbomRevision	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "PbomName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var pbomModel = new sap.ui.model.json.JSONModel();
                            var modifiedPbom = getEntityKey(data);
                            pbomModel.setData({
                                pbomRows	: modifiedPbom
                            });
                            sap.ui.getCore().setModel(pbomModel, "pbomModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "PbomItem":
                {
                    viewData.Projection = {
                        PbomItemName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "PbomItemName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            var pbomItemModel = new sap.ui.model.json.JSONModel();
                            pbomItemModel.setData({
                                pbomItemRows	: response
                            });
                            sap.ui.getCore().setModel(pbomItemModel, "pbomItemModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Bmr":
                {
                    viewData.Projection = {
                        BmrName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "BmrName",
                        Desc		: false
                    }];
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(viewData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(response) {
                            
                            var bmrModel = new sap.ui.model.json.JSONModel();
                            bmrModel.setData({
                                bmrRows	: response
                            });
                            sap.ui.getCore().setModel(bmrModel, "bmrModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "BmrItem":
                {
                    viewData.Projection = {
                        BmrItemName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "BmrItemName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) { sap.ui.core.BusyIndicator.hide();},
                        success: function(response) {
                            console.log("Result==>", response);
                            var bmrModel = new sap.ui.model.json.JSONModel();
                            bmrModel.setData({
                                bmritemRows: response
                            });
                            sap.ui.getCore().setModel(bmritemModel, "bmritemModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Certification":
                {
                    viewData.Projection = {
                        CertificationName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName			: "CertificationName",
                        Desc				: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) { sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            var certificationModel = new sap.ui.model.json.JSONModel();
                            certificationModel.setData({
                                certificationRows: response
                            });
                            sap.ui.getCore().setModel(certificationModel, "certificationModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "CheckList":
                {
                    viewData.Projection = {
                        CheckListName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "CheckListName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var checkListModel = new sap.ui.model.json.JSONModel();
                            checkListModel.setData({
                                checkListRows: response
                            });
                            sap.ui.getCore().setModel(checkListModel, "checkListModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Configuration":
                {
                    viewData.Projection = {
                        ConfigurationName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "ConfigurationName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var configurationModel = new sap.ui.model.json.JSONModel();
                            configurationModel.setData({
                                configurationRows: data
                            });
                            sap.ui.getCore().setModel(configurationModel, "configurationModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Part":
                {
                    viewData.Projection = {
                        PartName		: true,
                        PartRevision	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "PartName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var partModel = new sap.ui.model.json.JSONModel();
                            var modifiedPart = getPartEntityKey(data);
                            partModel.setData({
                                partRows: modifiedPart
                            });
                            sap.ui.getCore().setModel(partModel, "partModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "PackingMaterial":
                {
                    viewData.Projection = {
                        PackingMaterialName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName			: "PackingMaterialName",
                        Desc				: false
                    }];
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(viewData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(response) {
                            console.log("Result==>", response);
                            var packingMaterialModel = new sap.ui.model.json.JSONModel();
                            packingMaterialModel.setData({
                                packingMaterialRows: response
                            });
                            sap.ui.getCore().setModel(packingMaterialModel, "packingMaterialModel");
                        },
                        error				: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Formula":
                {
                    viewData.Projection = {
                        FormulaName  : true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "FormulaName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryDistinctService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var formulaModel = new sap.ui.model.json.JSONModel();
                            formulaModel.setData({
                                formulaRows: data
                            });
                            sap.ui.getCore().setModel(formulaModel, "formulaModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Customer":
                {
                    viewData.Projection = {
                        CustomerName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "CustomerName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryDistinctService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var customerModel = new sap.ui.model.json.JSONModel();
                            customerModel.setData({
                                customerRows: data
                            });
                            sap.ui.getCore().setModel(customerModel, "customerModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Manufacturer":
                {
                    viewData.Projection = {
                        ManufacturerName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName: "ManufacturerName",
                        Desc: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryDistinctService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var manufacturerModel = new sap.ui.model.json.JSONModel();
                            manufacturerModel.setData({
                                manufacturerRows: data
                            });
                            sap.ui.getCore().setModel(manufacturerModel, "manufacturerModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Supplier":
                {
                    viewData.Projection = {
                        SupplierName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName: "SupplierName",
                        Desc: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryDistinctService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success: function(data) {
                            var supplierModel = new sap.ui.model.json.JSONModel();
                            supplierModel.setData({
                                supplierRows: data
                            });
                            sap.ui.getCore().setModel(supplierModel, "supplierModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Transporter":
                {
                    viewData.Projection = {
                        TransporterName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName: "TransporterName",
                        Desc: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryDistinctService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var transporterModel = new sap.ui.model.json.JSONModel();
                            transporterModel.setData({
                                transporterRows: data
                            });
                            sap.ui.getCore().setModel(transporterModel, "transporterModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "DataCollectionSet":
                {
                    viewData.Projection = {
                        DcsName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName: "DcsName",
                        Desc: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) { sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var dcsModel = new sap.ui.model.json.JSONModel();
                            dcsModel.setData({
                                dcsRows: data
                            });
                            sap.ui.getCore().setModel(dcsModel, "dcsModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "ProcessDataSet":
                {
                    viewData.Projection = {
                        PdsName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "PdsName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var pdsModel = new sap.ui.model.json.JSONModel();
                            pdsModel.setData({
                                pdsRows	: data
                            });
                            sap.ui.getCore().setModel(pdsModel, "pdsModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Abbreviation":
                {
                    viewData.Projection = {
                        AbbreviationName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName		: "AbbreviationName",
                        Desc			: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            var abbreviationModel = new sap.ui.model.json.JSONModel();
                            abbreviationModel.setData({
                                abbreviationRows: response
                            });
                            sap.ui.getCore().setModel(abbreviationModel, "abbreviationModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "YCR":
                {
                    viewData.Projection = {
                        YcrName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName: "YcrName",
                        Desc: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success: function(data) {
                            var ycrModel = new sap.ui.model.json.JSONModel();
                            ycrModel.setData({
                                ycrRows: data
                            });
                            sap.ui.getCore().setModel(ycrModel, "ycrModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "LineClearanceCheck":
                {
                    viewData.Projection = {
                        LccName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName: "LccName",
                        Desc: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var lccModel = new sap.ui.model.json.JSONModel();
                            lccModel.setData({
                                lccRows: data
                            });
                            sap.ui.getCore().setModel(lccModel, "lccModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Email":
                {
                    viewData.Projection = {
                        EmailName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName		: "EmailName",
                        Desc			: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            
                            var emailModel = new sap.ui.model.json.JSONModel();
                            emailModel.setData({
                                emailRows: response
                            });
                            sap.ui.getCore().setModel(emailModel, "emailModel");
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Equipment":
                {
                    viewData.Projection = {
                        EquipmentName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "EquipmentName",
                        Desc		: false
                    }];
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(viewData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(data) {
                            var equipmentModel = new sap.ui.model.json.JSONModel();
                            equipmentModel.setData({
                                equipmentRows	: data
                            });
                            sap.ui.getCore().setModel(equipmentModel, "equipmentModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "EquipmentCategory":
                {
                    viewData.Projection = {
                        EquipmentCategoryName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName		: "EquipmentCategoryName",
                        Desc			: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var equipmentCategoryModel = new sap.ui.model.json.JSONModel();
                            equipmentCategoryModel.setData({
                                equipmentCategoryRows: data
                            });
                            sap.ui.getCore().setModel(equipmentCategoryModel, "equipmentCategoryModel");
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "EProcedure":
                {
                    viewData.Projection = {
                        EProcedureName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName		: "EProcedureName",
                        Desc			: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var eProcedureModel = new sap.ui.model.json.JSONModel();
                            eProcedureModel.setData({
                                eProcedureRows	: data
                            });
                            sap.ui.getCore().setModel(eProcedureModel, "eProcedureModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Factory":
                {
                    viewData.Projection = {
                        FactoryName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "FactoryName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            var factoryModel = new sap.ui.model.json.JSONModel();
                            console.log("Result==>", response);
                            factoryModel.setData({
                                facroryRows	: response
                            });
                            sap.ui.getCore().setModel(factoryModel, "factoryModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Groups":
                {
                    viewData.Projection = {
                        GroupName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "GroupName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success: function(response) {
                            var groupModel = new sap.ui.model.json.JSONModel();
                            groupModel.setData({
                                groupRows: response
                            });
                            sap.ui.getCore().setModel(groupModel, "groupModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Industry":
                {
                    viewData.Projection = {
                        IndustryName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName: "IndustryName",
                        Desc: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            var industryModel = new sap.ui.model.json.JSONModel();
                            industryModel.setData({
                                industryRows: response
                            });
                            sap.ui.getCore().setModel(industryModel, "industryModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Label":
                {
                    viewData.Projection = {
                        LabelName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "LabelName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success: function(response) {
                            var labelModel = new sap.ui.model.json.JSONModel();
                            labelModel.setData({
                                labelRows: response
                            });
                            sap.ui.getCore().setModel(labelModel, "labelModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "PageDetails":
                {
                    viewData.Projection = {
                        PageDetailsName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "PageDetailsName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var pageDetailsModel = new sap.ui.model.json.JSONModel();
                            pageDetailsModel.setData({
                                pageDetailsRows: response
                            });
                            sap.ui.getCore().setModel(pageDetailsModel, "pageDetailsModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Prefix":
                {
                    viewData.Projection = {
                        PrefixName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName: "PrefixName",
                        Desc: false
                    }];
                    
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var prefixModel = new sap.ui.model.json.JSONModel();
                            prefixModel.setData({
                                prefixRows: response
                            });
                            sap.ui.getCore().setModel(prefixModel, "prefixModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Privileges":
                {
                    viewData.Projection = {
                        PrivilegesName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName		: "PrivilegesName",
                        Desc			: false
                    }];
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(viewData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(response) {
                            console.log("Result==>", response);
                            var privilegesModel = new sap.ui.model.json.JSONModel();
                            privilegesModel.setData({
                                privilegesRows: response
                            });
                            sap.ui.getCore().setModel(privilegesModel, "privilegesModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Roles":
                {
                    viewData.Projection = {
                        RolesName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "RolesName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var rolesModel = new sap.ui.model.json.JSONModel();
                            rolesModel.setData({
                                rolesRows: response
                            });
                            sap.ui.getCore().setModel(rolesModel, "rolesModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Operation":
                {
                    viewData.Projection = {
                        OperationName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "OperationName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var operationModel = new sap.ui.model.json.JSONModel();
                            operationModel.setData({
                                operationRows: response
                            });
                            sap.ui.getCore().setModel(operationModel, "operationModel");
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "ProductionLine":
                {
                    viewData.Projection = {
                        ProductionLineName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "ProductionLineName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            var productionLineModel = new sap.ui.model.json.JSONModel();
                            productionLineModel.setData({
                                productionLineRows: response
                            });
                            sap.ui.getCore().setModel(productionLineModel, "productionLineModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "ReasonCodes":
                {
                    viewData.Projection = {
                        ReasonCodesName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "ReasonCodesName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var reasonCodesModel = new sap.ui.model.json.JSONModel();
                            reasonCodesModel.setData({
                                reasonCodesRows: response
                            });
                            sap.ui.getCore().setModel(reasonCodesModel, "reasonCodesModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Rule":
                {
                    viewData.Projection = {
                        RuleName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "RuleName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            var ruleModel = new sap.ui.model.json.JSONModel();
                            ruleModel.setData({
                                ruleRows: data
                            });
                            sap.ui.getCore().setModel(ruleModel, "ruleModel");
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "WorkInstruction":
                {
                    viewData.Projection = {
                        WorkInstructionName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "WorkInstructionName",
                        Desc		: false
                    }];
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(viewData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(data) {
                            console.log("Result==>", data);
                            var workInsModel = new sap.ui.model.json.JSONModel();
                            workInsModel.setData({
                                workInsRows: data
                            });
                            sap.ui.getCore().setModel(workInsModel, "workInsModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "WorkCenter":
                {
                    viewData.Projection = {
                        WorkCenterName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "WorkCenterName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var workCenterModel = new sap.ui.model.json.JSONModel();
                            workCenterModel.setData({
                                workCenterRows: response
                            });
                            sap.ui.getCore().setModel(workCenterModel, "workCenterModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Workflow":
                {
                    viewData.Projection = {
                        WorkflowName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "WorkflowName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var workflowModel = new sap.ui.model.json.JSONModel();
                            workflowModel.setData({
                                workflowRows: response
                            });
                            sap.ui.getCore().setModel(workflowModel, "workflowModel");
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "UOM":
                {
                    viewData.Projection = {
                        UOMName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "UOMName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success: function(response) {
                            var uomModel = new sap.ui.model.json.JSONModel();
                            uomModel.setData({
                                uomRows: response
                            });
                            sap.ui.getCore().setModel(uomModel, "uomModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "SamplingPlan":
                {
                    viewData.Projection = {
                        SamplingPlanName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "SamplingPlanName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            var samplingPlanModel = new sap.ui.model.json.JSONModel();
                            samplingPlanModel.setData({
                                samplingRows: response
                            });
                            sap.ui.getCore().setModel(samplingPlanModel, "samplingPlanModel");
                        },
                        error			: function(response) {
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Shift":
                {
                    viewData.Projection = {
                        ShiftName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "ShiftName",
                        Desc		: false
                    }];
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(viewData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(response) {
                            console.log("Result==>", response);
                            var shiftModel = new sap.ui.model.json.JSONModel();
                            shiftModel.setData({
                                shiftRows: response
                            });
                            sap.ui.getCore().setModel(shiftModel, "shiftModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Specification":
                {
                    viewData.Projection = {
                        SpecificationName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName		: "SpecificationName",
                        Desc			: false
                    }];
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(viewData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(response) {
                            var specificationModel = new sap.ui.model.json.JSONModel();
                            specificationModel.setData({
                                specificationRows: response
                            });
                            sap.ui.getCore().setModel(specificationModel, "specificationModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "DesignerHierarchy":
                {
                    viewData.Projection = {
                        DesignerHierarchyName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "DesignerHierarchyName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var hierarchyModel = new sap.ui.model.json.JSONModel();
                            hierarchyModel.setData({
                                hierarchyRows: response
                            });
                            sap.ui.getCore().setModel(hierarchyModel, "hierarchyModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "OperationQC":
                {
                    viewData.Projection = {
                        OperationName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "OperationName",
                        Desc		: false
                    }];
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(viewData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(response) {
                            
                            var operationModel = new sap.ui.model.json.JSONModel();
                            operationModel.setData({
                                operationRows: response
                            });
                            sap.ui.getCore().setModel(operationModel, "operationModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "ProcessDataSetQC":
                {
                    viewData.Projection = {
                        PdsName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "PdsName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var operationModel = new sap.ui.model.json.JSONModel();
                            operationModel.setData({
                                operationRows: response
                            });
                            sap.ui.getCore().setModel(operationModel, "operationModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "YCRQC":
                {
                    viewData.Projection = {
                        YcrName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "YcrName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var operationModel = new sap.ui.model.json.JSONModel();
                            operationModel.setData({
                                operationRows: response
                            });
                            sap.ui.getCore().setModel(operationModel, "operationModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "Bmr":
                {
                    viewData.Projection = {
                        BmrName: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "BmrName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var operationModel = new sap.ui.model.json.JSONModel();
                            operationModel.setData({
                                operationRows: response
                            });
                            sap.ui.getCore().setModel(operationModel, "operationModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            case "BmrQC":
                {
                    viewData.Projection = {
                        BmrName	: true
                    };
                    viewData.OrderBy = [{
                        ColumnName	: "BmrName",
                        Desc		: false
                    }];
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            var operationModel = new sap.ui.model.json.JSONModel();
                            operationModel.setData({
                                operationRows: response
                            });
                            sap.ui.getCore().setModel(operationModel, "operationModel");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    break;
                }
            default:
                break;
        }
    } 
function getEntityvalue(entityName, viewFilterData) {
    switch (entityName) {
        case "ApplicationUser":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    UserId: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "UserId",
                    Desc		: false
                }];
                break;
            }
        case "Bom":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    BomName		: "MemberName",
                    BomRevision	: "MemberValue"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "BomName",
                    Desc		: false
                }];
                break;
            }
        case "BomItem":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    BomItemName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "BomItemName",
                    Desc		: false
                }];
                break;
            }
        case "Pbom":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    PbomName		: "MemberName",
                    PbomRevision	: "MemberValue"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "PbomName",
                    Desc		: false
                }];
                break;
            }
        case "PbomItem":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    PbomItemName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "PbomItemName",
                    Desc		: false
                }];
                break;
            }
        case "Bmr":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    BmrName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "BmrName",
                    Desc		: false
                }];
                break;
            }
        case "BmrItem":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    BmrItemName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "BmrItemName",
                    Desc		: false
                }];
                break;
            }
        case "Configuration":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    ConfigurationName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "ConfigurationName",
                    Desc		: false
                }];
                break;
            }
        case "Project":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    ProjectName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "ProjectName",
                    Desc		: false
                }];
                break;
            }
        case "Certification":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    CertificationName: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "CertificationName",
                    Desc		: false
                }];
                break;
            }
        case "CheckList":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    CheckListName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "CheckListName",
                    Desc		: false
                }];
                break;
            }
        case "Formula":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    FormulaName	: "MemberName",
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "FormulaName",
                    Desc		: false
                }];
                break;
            }
        case "Customer":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    CustomerName	: "MemberName",
                    AddressType		: "MemberValue"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "CustomerName",
                    Desc		: false
                }];
                break;
            }
        case "Manufacturer":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    ManufacturerName	: "MemberName",
                    AddressType			: "MemberValue"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "ManufacturerName",
                    Desc		: false
                }];
                break;
            }
        case "Supplier":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    SupplierName	: "MemberName",
                    AddressType		: "MemberValue"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "SupplierName",
                    Desc		: false
                }];
                break;
            }
        case "Transporter":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    TransporterName	: "MemberName",
                    AddressType		: "MemberValue"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "TransporterName",
                    Desc		: false
                }];
                break;
            }
        case "DataCollectionSet":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    DcsName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "DcsName",
                    Desc		: false
                }];
                break;
            }
        case "ProcessDataSet":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    PdsName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "PdsName",
                    Desc		: false
                }];
                break;
            }
        case "Abbreviation":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    AbbreviationName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "AbbreviationName",
                    Desc		: false
                }];
                break;
            }
        case "YCR":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    YcrName		: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "YcrName",
                    Desc		: false
                }];
                break;
            }
        case "LineClearanceCheck":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    LccName		: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "LccName",
                    Desc		: false
                }];
                break;
            }
        case "Email":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    EmailName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "EmailName",
                    Desc		: false
                }];
                break;
            }
        case "Equipment":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    EquipmentName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "EquipmentName",
                    Desc		: false
                }];
                break;
            }
        case "EquipmentCategory":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    EquipmentCategoryName: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "EquipmentCategoryName",
                    Desc		: false
                }];
                break;
            }
        case "EProcedure":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    EProcedureName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "EProcedureName",
                    Desc		: false
                }];
                break;
            }
        case "Factory":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    FactoryName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "FactoryName",
                    Desc		: false
                }];
                break;
            }
        case "Groups":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    GroupName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "GroupName",
                    Desc		: false
                }];
                break;
            }
        case "Industry":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    IndustryName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "IndustryName",
                    Desc		: false
                }];
                break;
            }
        case "Label":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    LabelName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "LabelName",
                    Desc		: false
                }];
                break;
            }
        case "Operation":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    OperationName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "OperationName",
                    Desc		: false
                }];
                break;
            }
        case "PageDetails":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    PageDetailsName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "PageDetailsName",
                    Desc		: false
                }];
                break;
            }
        case "Part":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.OrderBy = [{
                    ColumnName	: "PartName",
                    Desc		: false
                }];
                viewFilterData.Projection = {
                    PartName		: "MemberName",
                    PartRevision	: "MemberValue"
                };
                break;
            }
        case "PackingMaterial":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    PackingMaterialName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "PackingMaterialName",
                    Desc		: false
                }];
                break;
            }
        case "Prefix":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    PrefixName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "PrefixName",
                    Desc		: false
                }];
                break;
            }
        case "Privileges":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    PrivilegesName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "PrivilegesName",
                    Desc		: false
                }];
                break;
            }
        case "ProductionLine":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    ProductionLineName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "ProductionLineName",
                    Desc		: false
                }];
                break;
            }
        case "ReasonCodes":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    ReasonCodesName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "ReasonCodesName",
                    Desc		: false
                }];
                break;
            }
        case "Roles":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    RolesName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "RolesName",
                    Desc		: false
                }];
                break;
            }
        case "Rule":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    RuleName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "RuleName",
                    Desc		: false
                }];
                break;
            }
        case "WorkCenter":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    WorkCenterName: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "WorkCenterName",
                    Desc		: false
                }];
                break;
            }
        case "Workflow":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    WorkflowName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "WorkflowName",
                    Desc		: false
                }];
                break;
            }
        case "WorkInstruction":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    WorkInstructionName: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "WorkInstructionName",
                    Desc		: false
                }];
                break;
            }
        case "UOM":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    UOMName		: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "UOMName",
                    Desc		: false
                }];
                break;
            }
        case "SamplingPlan":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    SamplingPlanName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "SamplingPlanName",
                    Desc		: false
                }];
                break;
            }
        case "Specification":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    SpecificationName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "SpecificationName",
                    Desc		: false
                }];
                break;
            }
        case "Shift":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    ShiftName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "ShiftName",
                    Desc		: false
                }];
                break;
            }
        case "DesignerHierarchy":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    DesignerHierarchyName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "DesignerHierarchyName",
                    Desc		: false
                }];
                break;
            }
        case "OperationQC":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    OperationName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "OperationName",
                    Desc		: false
                }];
                break;
            }
        case "ProcessDataSetQC":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    PdsName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "PdsName",
                    Desc		: false
                }];
                break;
            }
        case "YCRQC":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    YcrName	: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "YcrName",
                    Desc		: false
                }];
                break;
            }
        case "Bmr":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    BmrName		: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "BmrName",
                    Desc		: false
                }];
                break;
            }
        case "BmrQC":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.Projection = {
                    BmrName		: "MemberName"
                };
                viewFilterData.OrderBy = [{
                    ColumnName	: "BmrName",
                    Desc		: false
                }];
                break;
            }
        default:
            break;
    }
    return viewFilterData;
}