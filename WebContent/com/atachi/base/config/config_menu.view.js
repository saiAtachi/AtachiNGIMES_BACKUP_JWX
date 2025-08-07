Array.prototype.get = function(detailId) {
    for (var i = 0; i < this.length; i++) {
        if (this[i].DetailId === detailId) {
            return this[i];
        } else {
            continue;
        }
    }
    return null;
};
sap.ui.jsview("com.atachi.base.config.config_menu", {
    getControllerName: function() {
        return "com.atachi.base.config.config_menu";
    },
    createContent: function(oController) {
        var replaceObjList	= [];
        var importJobId 	= 0;
        modelTrxCols 		= null;
        configsaveAsLayout = new sap.ui.commons.layout.MatrixLayout();
        var handleSelect = function(oEvent) {
            alert("Menu Event fired...");
        };
        var itemNameLabel = new sap.ui.commons.Label({
            text	: "Configuration Name:"
        });
        var itemNameLabel_conf	= new sap.ui.commons.Label();
        var itemSampleLabel 	= new sap.ui.commons.Label({
            text	: ""
        });
        var itemNameTF_conf = new sap.ui.commons.DropdownBox({
            tooltip	: "Name"
        });
        var itemNameTF = new sap.ui.commons.DropdownBox({
            tooltip	: "Configuration Name"
        });
        var saveAsResponse = new sap.ui.commons.TextView({
            tooltip	: "Results"
        });
        var itemNameBtn	= new sap.ui.commons.Button({
            text	: "Save",
            style	: sap.ui.commons.ButtonStyle.Accept,
            press	: createSaveAs
        });
        var buttonClose	= new sap.ui.commons.Button({
            text	: "Close",
            style	: sap.ui.commons.ButtonStyle.Accept,
            press	: closeDialog
        });
        dialogconfigNameComboTemplate	= new sap.ui.core.ListItem({
            text	: "{distinctConfig>ConfigName}"
        });
        dialogconfigEntityTypeTemplate	= new sap.ui.core.ListItem({
            text	: "{dialogconfigEntityType>/configNameList}"
        });
        dialogconfigNameTemplate	= new sap.ui.core.ListItem({
            text	: "{dialogConfigurationDistinctModel>ConfigurationName}"
        });
        initializeSaveAs();

        function createSaveAs() {
            var createJSONData 						= {};
            createJSONData.NewEntityName 			= itemNameTF_conf.getValue();
            createJSONData.NewConfigurationName 	= itemNameTF.getValue();
            createJSONData.KeyData					= {
                ConfigurationName	: configKeyGlobal,
                EntityName	: configEntityName,
                ConfigurationAttribute	: {
                    EntityType	: configEntityType
                }
            };
            createJSONData.schemaName 				= schemaPackName;
            createJSONData.cdsName 					= cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/configuration/SaveAsConfigValuesService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(createJSONData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(response) {
                    console.log("Result==>", response);
                    saveAsResponse.setText(JSON.stringify(response));
                    refrshConfigurationValues();
                },
                error			: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) saveAsResponse.setText(JSON.stringify(response.responseText));
                    else saveAsResponse.setText("Invalid Service Name");
                },
            });
        }

        function refrshConfigurationValues() {
            var viewData 				= {};
            viewData.EntityName 		= "ConfigurationValues";
            viewData.Condition 			= [{
                ColumnName	: "ConfigurationAttribute.EntityType",
                Value		: configEntityType
            }];
            viewData.Projection 		= {
                EntityName			: true,
                ConfigurationName	: true
            };
            viewData.OrderBy 			= [{
                ColumnName	: "EntityName",
                Desc		: false
            }, {
                ColumnName	: "ConfigurationName",
                Desc		: false
            }];
            viewData.schemaName 		= schemaPackName;
            viewData.cdsName 			= cdsName;
            
            console.log("configEntityType", configEntityType + "ConfigurationName", configKeyGlobal);
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                success			: function(data) {
                    var combinedData 	= getCombinedKey(data, "ConfigName");
                    var baseConfigModel = new sap.ui.model.json.JSONModel();
                    baseConfigModel.setData({
                        configRows	: combinedData
                    });
                    var modelValue = "baseConfigModel" + configEntityType;
                    console.log("modelValue" + modelValue);
                    sap.ui.getCore().setModel(baseConfigModel, modelValue);
                },
                error			: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var handleSaveAs = function(oEvent) {
            setSaveAsComponents();
            var configEntityTypeModel 	= new sap.ui.model.json.JSONModel();
            var isValidStdObject 		= true;
            var oAttributeMapData 		= {};
            oAttributeMapData.EntityName 	= configEntityType;
            
            oAttributeMapData.schemaName 	= schemaPackName;
            oAttributeMapData.cdsName 		= cdsName;
            
            switch (configEntityType) {
                case "ApplicationUser":
                    oAttributeMapData.Projection = {
                        UserId			: "MemberName"
                    };
                    break;
                case "Factory":
                    oAttributeMapData.Projection = {
                        FactoryName		: "MemberName"
                    };
                    break;
                case "Industry":
                    oAttributeMapData.Projection = {
                        IndustryName	: "MemberName"
                    };
                    break;
                case "Label":
                    oAttributeMapData.Projection = {
                        LabelName		: "MemberName"
                    };
                    break;
                case "Operation":
                    oAttributeMapData.Projection = {
                        OperationName	: "MemberName"
                    };
                    break;
                case "Rule":
                    oAttributeMapData.Projection = {
                        RuleName		: "MemberName"
                    };
                    break;
                case "Roles":
                    oAttributeMapData.Projection = {
                        RolesName		: "MemberName"
                    };
                    break;
                case "PageDetails":
                    oAttributeMapData.Projection = {
                        PageDetailsName	: "MemberName"
                    };
                    break;
                case "Specification":
                    oAttributeMapData.Projection = {
                        SpecificationName: "MemberName"
                    };
                    break;
                case "WorkCenter":
                    oAttributeMapData.Projection = {
                        WorkCenterName: "MemberName"
                    };
                    break;
                case "Equipment":
                    oAttributeMapData.Projection = {
                        EquipmentName: "MemberName"
                    };
                    break;
                default:
                    isValidStdObject = false;
            }
            if (isValidStdObject) {
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(oAttributeMapData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        configEntityTypeModel.setData({
                            configEntityTypeRows	: data
                        });
                        itemNameTF_conf.bindItems("configEntityTypeModel>/configEntityTypeRows", configEntityTypeTemplate);
                    },
                    error		: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
                var viewData 				= {};
                viewData.EntityName 		= "Configuration";
                viewData.Projection 		= {
                    ConfigurationName	: true
                };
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
                        itemNameTF.removeAllItems();
                        for (var indexInner = 0; indexInner < data.length; indexInner++) {
                            itemNameTF.addItem(new sap.ui.core.ListItem({
                                text: data[indexInner].ConfigurationName
                            }));
                        }
                    },
                    error			: function(response) {
                        console.log("Request Failed==>", response);
                    },
                });
            }
            saveAsDialog.open();
        };

        function setSaveAsComponents() {
            itemNameLabel_conf.setText(configEntityType + " Name:");
            saveAsDialog.removeAllContent();
            configsaveAsLayout.removeAllRows();
            if (configEntityName === null) {
                saveAsResponse.setText("Please Select Any Item From Configuration!!!");
                configsaveAsLayout.createRow(saveAsResponse);
                saveAsDialog.addContent(configsaveAsLayout);
            } else {
                configsaveAsLayout.createRow(itemNameLabel_conf, itemNameTF_conf);
                configsaveAsLayout.createRow(itemNameLabel, itemNameTF);
                itemNameTF_conf.setValue(configEntityName);
                itemNameTF.setValue(configKeyGlobal);
                configsaveAsLayout.createRow(itemSampleLabel, itemNameBtn);
                configsaveAsLayout.createRow(saveAsResponse);
                saveAsDialog.addContent(configsaveAsLayout);
                saveAsResponse.setText("");
            }
        }

        function initializeSaveAs() {
                saveAsDialog = new sap.ui.commons.Dialog();
                saveAsDialog.setKeepInWindow(true);
                saveAsDialog.setTitle("Save As");
                saveAsDialog.setWidth("500px");
                saveAsDialog.setHeight("200px");
                saveAsDialog.setAutoClose(false);
                saveAsDialog.addButton(buttonClose);
            }
           
        function closeDialog(oControlEvent) {
                oControlEvent.getSource().getParent().close();
            }
        
        importModel = new sap.ui.model.json.JSONModel();
        exportLayout = new sap.ui.commons.layout.MatrixLayout();
        importLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed	: true,
            width		: '680px',
            columns		: 5,
            widths		: ['160px', '160px', '180px', '90px', '90px']
        });
        serverResponse = new sap.ui.commons.TextView({
            design	: sap.ui.commons.TextViewDesign.H5
        });
        serverResponseExport = new sap.ui.commons.TextView({
            design	: sap.ui.commons.TextViewDesign.H5
        });
        pendingItemTitle = new sap.ui.commons.TextView({
            design	: sap.ui.commons.TextViewDesign.H4
        });
        initializeExport();
        initializeImport();
        
        function initializeExport() {
            exportDialog = new sap.ui.commons.Dialog();
            exportDialog.setKeepInWindow(true);
            exportDialog.setTitle("Export Objects");
            exportDialog.setWidth("700px");
            exportDialog.setHeight("350px");
            exportDialog.setAutoClose(false);
            var buttonClose = new sap.ui.commons.Button({
                text	: "Close",
                style	: sap.ui.commons.ButtonStyle.Accept,
                press	: closeDialog
            });
            exportDialog.addButton(buttonClose);
            exportDialog.setDefaultButton(buttonClose);
        }

        function initializeImport() {
            importDialog = new sap.ui.commons.Dialog();
            importDialog.setKeepInWindow(true);
            importDialog.setTitle("Import Objects");
            importDialog.setWidth("700px");
            importDialog.setHeight("450px");
            importDialog.setAutoClose(false);
            var buttonClose = new sap.ui.commons.Button({
                text	: "Close",
                style	: sap.ui.commons.ButtonStyle.Accept,
                press	: closeDialog
            });
            importDialog.addButton(buttonClose);
            importDialog.setDefaultButton(buttonClose);
        }
        var handleImport = function(oEvent) {
            setImportComponents();
            serverResponse.setText("");
            importDialog.open();
        };
        var handleExport = function(oEvent) {
            setExportComponents();
            serverResponseExport.setText("");
            exportDialog.open();
        };

        function setImportComponents() {
            selectedImportIds 			= [];
            importDetailsJSONObjects 	= {};
            importDetailsJSONArray 		= [];
            importJobId 				= 0;
            importDialog.removeAllContent();
            importLayout.removeAllRows();
            oFileUploader 	= new sap.ui.commons.FileUploader({});
            buttonImport 	= new sap.ui.commons.Button({
                text	: "Import Objects",
                style	: sap.ui.commons.ButtonStyle.Accept,
                press	: processTextFile
            });
            fileUploadMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            fileUploadMLC.setColSpan(2);
            fileUploadMLC.addContent(oFileUploader);
            importLayout.createRow(fileUploadMLC, buttonImport);
            pendingItemTitle.setText("Imported Object Details:");
            tableTitleMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            tableTitleMLC.setColSpan(5);
            tableTitleMLC.addContent(pendingItemTitle);
            importLayout.createRow(tableTitleMLC);
            importTableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            importTableMLC.setColSpan(5);
            var importDataTable = new sap.ui.table.DataTable({
                visibleRowCount	: 6,
                selectionMode	: sap.ui.table.SelectionMode.Multiple,
                editable		: false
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
                    text	: "ImportType"
                }),
                template: oControl,
                sortProperty	: "ImportType",
                filterProperty	: "ImportType"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "RecordId");
            importDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text	: "RecordId"
                }),
                template		: oControl,
                sortProperty	: "RecordId",
                filterProperty	: "RecordId"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "RecordType");
            importDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text	: "RecordType"
                }),
                template		: oControl,
                sortProperty	: "RecordType",
                filterProperty	: "RecordType"
            }));
            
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
            responseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            responseMLC.setColSpan(5);
            responseMLC.addContent(serverResponse);
            importLayout.createRow(responseMLC);
            importLayout.createRow(replaceButton, skipButton);
            importDialog.addContent(importLayout);
            	
            function replaceObject() {
                var selectedReplaceObj 	= [];
                console.log("List of Objects imported Objects=" + JSON.stringify(replaceObjList));
                console.log("List of Detail Id=" + JSON.stringify(selectedImportIds));
                for (var outerIndex = 0; outerIndex < selectedImportIds.length; outerIndex++) {
                    console.log("selectedImportIds=" + selectedImportIds[outerIndex]);
                    var tempObj = replaceObjList.get(selectedImportIds[outerIndex]);
                    console.log("Object got from Array=" + JSON.stringify(tempObj));
                    if (tempObj != null) {
                        selectedReplaceObj[selectedReplaceObj.length] = tempObj;
                        console.log("Object Added to the List=" + JSON.stringify(tempObj));
                    }
                }
                console.log("List of Objects going to be replaced=" + JSON.stringify(selectedReplaceObj));
                if (selectedReplaceObj.length > 0) {
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/configuration/ReplaceConfigValuesService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(selectedReplaceObj),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            console.log("Request Response==>", data);
                            serverResponse.setText(data);
                            refreshTable();
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) serverResponse.setText("Invalid Service Name");
                            else serverResponse.setText("Invalid Service Name");
                        }
                    });
                    selectedImportIds = [];
                    importDataTable.clearSelection();
                } else {
                    serverResponse.setText("Please Select Rows To Be Replaced.");
                }
            }

            function skipObject() {
                if (selectedImportIds.length > 0) {
                    var skipData = {};
                    skipData.detailIdList = selectedImportIds;
                    skipData.Status = "SKIPPED";
                    skipData.Projection = {
                        ApplicationAttribute: true,
                        UserAttribute: true,
                        ColumnEditType: true
                    };
                    console.log("selectedImportIds", selectedImportIds);
                    var createJSONFinishData = {};
                    createJSONFinishData.JSONEntityData = skipData;
                    createJSONFinishData.Action = "skipImportHeader";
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
                            console.log("Result==>", finalvalue);
                            serverResponse.setText("Selected Configurations Skipped Successfully.");
                            refreshTable();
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
                    success			: function(tableValue) {
                        importModel.setData({
                            importRows	: tableValue
                        });
                        importDataTable.setModel(importModel);
                        importDataTable.bindRows("/importRows");
                    }
                });
            }

            function processTextFile() {
                var fileToLoad = oFileUploader.oFileUpload.files[0];
                if (fileToLoad !== undefined) {
                    createJSONData 						= {};
                    serverResponse.setText("Importing Objects started...");
                    var totalObjectCount 				= 0;
                    headerData 							= {};
                    headerData.ImportJobStatus 			= 'STARTED';
                    headerData.TotalRecordsImported 	= totalObjectCount;
                    headerData.UserId 					= sessionUserId;
                    headerData.ImportStartTime			= new Date();
                    createJSONData.JSONEntityData 		= headerData;
                    createJSONData.Action 				= "addImportHeader";
                    createJSONData.schemaName 			= schemaPackName;
                    createJSONData.cdsName 				= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/ImportandExportService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(createJSONData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            importJobId = parseInt(response);
                            serverResponse.setText("Importing Objects Started...");
                            console.log("s", importJobId);
                            name 	= fileToLoad.name;
                            type 	= fileToLoad.type;
                            console.log('after file read');
                            var reader = new FileReader();
                            reader.onload = function(fileLoadedEvent) {
                                var textFromFileLoaded = fileLoadedEvent.target.result;
                               
                                data = JSON.parse(textFromFileLoaded);
                                console.log("Data from File to import=" + JSON.stringify(data));
                                console.log('No of Objects in file=' + data.length);
                                for (var entityIndex = 0; entityIndex < data.length; entityIndex++) {
                                    var allConfig = data[entityIndex];
                                    for (var index = 0; index < allConfig.length; index++) {
                                        serverResponse.setText("Importing Objects...");
                                        console.log("Config Values row=" + JSON.stringify(allConfig[index]));
                                        var configValue = allConfig[index];
                                        var attrValue = configValue.AttributeValues;
                                        delete configValue["AttributeValues"];
                                        d = {
                                            "EntityName"		: "Assembly",
                                            "ConfigurationName"	: "1",
                                            "AttributeValues"	: "",
                                            "ConfigurationAttribute": {
                                                "EntityType"	: "Operation",
                                                "AttributeName"	: "Comments"
                                            }
                                        };
                                        var importData = {};
                                        importData.Key = configValue;
                                        importData.AttrValue = attrValue;
                                        importData.ImportJobId = importJobId;
                                        importData.schemaName 	= schemaPackName;
                                        importData.cdsName 		= cdsName;
                                        $.ajax({
                                            type			: "POST",
                                            url				: "/" + schemaPackName + "/xsds/configuration/Config_AddServiceImport.xsjs",
                                            contentType		: "application/json",
                                            data			: JSON.stringify(importData),
                                            dataType		: "json",
                                            beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                            complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                            success			: function(response) {
                                                console.log("Result==>", response);
                                                replaceObjList[replaceObjList.length] = response;
                                            }
                                        });
                                    }
                                }
                                var headerFinishData 				= {};
                                var createJSONFinishData 			= {};
                                headerFinishData.ImportJobStatus 	= 'COMPLETED';
                                headerFinishData.ImportJobId 		= importJobId;
                                headerFinishData.ImportCompleteTime = new Date();
                                createJSONFinishData.JSONEntityData = headerFinishData;
                                createJSONFinishData.Action 		= "updateImportHeader";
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
                                    success			: function(response) {
                                        console.log("Result==>", response);
                                        serverResponse.setText("Importing Objects Completed.");
                                        refreshTable();
                                    },
                                    error: function(response) {
                                        console.log("Request Failed==>", response);
                                        if (response.responseText.indexOf('<html>') == -1) serverResponse.setText("Invalid Service Name");
                                        else serverResponse.setText("Invalid Service Name");
                                    }
                                });
                                importDataTable.attachRowSelect(function(event) {
                                    var selectedRow = event.getParameter("rowContext");
                                    importDetailId = importModel.getProperty("DetailId", selectedRow);
                                    var importType = importModel.getProperty("ImportType", selectedRow);
                                    console.log("importDetailId-" + importDetailId);
                                    if (importType == "PENDING_DECISION") {
                                        if (importDetailId != null && selectedImportIds.indexOf(importDetailId) == -1) {
                                            selectedImportIds[selectedImportIds.length] = parseInt(importDetailId);
                                        }
                                    }
                                });
                            };
                            reader.readAsText(fileToLoad, "UTF-8");
                            
                        }
                    });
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
                entityTemplate.bindProperty("text", "EntityType");
                var objectTemplate = new sap.ui.core.ListItem();
                objectTemplate.bindProperty("text", "ConfigName");
                exportLayout.createRow(entityListBox, objectsListBox);
                var entityItemModel = new sap.ui.model.json.JSONModel();
                var viewData = {};
                viewData.EntityName = "ConfigurationAttributes";
                viewData.Projection = {
                    EntityType: true
                };
                viewData.schemaName 	= schemaPackName;
                viewData.cdsName 		= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        console.log("Export Data-", data);
                        entityItemModel.setData({
                            memberRows: data
                        });
                        if (data.length > 0) {
                            entityListBox.setModel(entityItemModel);
                            entityListBox.bindAggregation("items", "/memberRows", entityTemplate);
                        } else {}
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                    },
                });
                entityName 			= null;
                allObjectsArray 	= [];

                function handleEntity() {
                    console.log('Inside handle entity method');
                    entityName = entityListBox.getSelectedItem().getText();
                    entityArray = entityName.split("(");
                    entityName = entityArray[0];
                    objectItemModel = new sap.ui.model.json.JSONModel();
                    console.log("entityName", entityName);
                    var viewData = {};
                    viewData.EntityName = "ConfigurationValues";
                    viewData.Condition = [{
                        ColumnName: "ConfigurationAttribute.EntityType",
                        Value	: entityName,
                    }];
                    viewData.Projection = {
                        EntityName			: true,
                        ConfigurationName	: true
                    };
                    viewData.schemaName 	= schemaPackName;
                    viewData.cdsName 		= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            console.log("selected Entity:-", data);
                            var combinedData = getCombinedKey(data, "ConfigName");
                            objectItemModel.setData({
                                memberRows	: combinedData
                            });
                            objectsListBox.setModel(objectItemModel);
                            objectsListBox.bindAggregation("items", "/memberRows", objectTemplate);
                            entityListBox.getSelectedItem().setText(entityName + '(' + combinedData.length + ')');
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                        },
                    });
                }

                function handleObject() {
                    console.log('Inside handleObject method');
                    var selectedItems = objectsListBox.getSelectedItems();
                    console.log('Individual Items', selectedItems[selectedItems.length - 1]);
                    objectName = selectedItems[selectedItems.length - 1].getText();
                    allObjectsArray[allObjectsArray.length] = entityName + "," + objectName;
                    console.log('item -' + objectName + 'count-' + allObjectsArray.length);
                    serverResponseExport.setText('No of Objects added in Export List-' + squash(allObjectsArray));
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

                function startExportProcess() {
                    if (allObjectsArray.length > 0) {
                        serverResponseExport.setText("Exporting Objects Started...");
                        var exportJobId = null;
                        var totalObjectCount = allObjectsArray.length;
                        headerData = {};
                        var startDate = new Date();
                        createJSONData = {};
                        headerData.UserId = sessionUserId;
                        headerData.ExportJobStatus = 'STARTED';
                        headerData.TotalRecordsExported = totalObjectCount;
                        headerData.ExportStartTime = startDate;
                        createJSONData.JSONEntityData = headerData;
                        createJSONData.Action = "addImportandExportHeader";
                        createJSONData.schemaName 	= schemaPackName;
                        createJSONData.cdsName 		= cdsName;
                        $.ajax({
                            type			: "POST",
                            url				: "/" + schemaPackName + "/xsds/designer/ImportandExportService.xsjs",
                            contentType		: "application/json",
                            data			: JSON.stringify(createJSONData),
                            dataType		: "json",
                            beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                            complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                            success			: function(response) {
                                exportJobId = parseInt(response);
                                serverResponseExport.setText("Exporting Objects...");
                                var entity = 'ConfigurationValues';
                                var jsonToWrite = [];
                                console.log("All Array Configuration Objects=" + allObjectsArray);
                                for (var index = 0; index < allObjectsArray.length; index++) {
                                    objArray = allObjectsArray[index].split(',');
                                    if (objArray.length == 2) {
                                        var sEntityType = objArray[0];
                                        var entityKeys = objArray[1];
                                        setExportDetails(entity, entityKeys, exportJobId);
                                        var configArray = entityKeys.split("..");
                                        console.log("Each Entity Key=" + configArray);
                                        if (configArray.length == 2) {
                                            var viewFilterData = {};
                                            viewFilterData.EntityName = 'ConfigurationValues';
                                            viewFilterData.Condition = [{
                                                ColumnName: "EntityName",
                                                Value: configArray[0]
                                            }, {
                                                ColumnName: "ConfigurationName",
                                                Value: configArray[1]
                                            }, {
                                                ColumnName: "ConfigurationAttribute.EntityType",
                                                Value: sEntityType
                                            }];
                                            viewFilterData.Projection = {
                                                EntityName: true,
                                                ConfigurationName: true,
                                                AttributeValues: true,
                                                ConfigurationAttribute: {
                                                    EntityType: true,
                                                    AttributeName: true
                                                }
                                            };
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
                                                success			: function(tableValue) {
                                                    totalObjectCount--;
                                                    jsonToWrite[jsonToWrite.length] = tableValue;
                                                    console.log("Config Values=", JSON.stringify(jsonToWrite));
                                                    if (totalObjectCount == 0) {
                                                        var textFileAsBlob = new Blob(
                                                            [JSON.stringify(jsonToWrite)], {
                                                                type: 'text/plain'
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
                                                            serverResponseExport.setText("Exporting Objects Completed.");
                                                        }
                                                    }
                                                }
                                            });
                                        }
                                        // }
                                    }
                                }
                            }
                        });
                    } else {
                        serverResponseExport.setText("Please Select The Objects To Export.");
                    }
                }

                function setExportDetails(entity, entityKeys, exportJobId) {
                        for (var i = 0; i < entityKeys.length; i++) {
                            createJSONFinishData 					= {};
                            exportDetails 							= {};
                            exportDetails.RecordId 					= entity;
                            exportDetails.RecordType 				= entityKeys[i];
                            exportDetails.ExportHeaderRef 			= exportJobId;
                            createJSONFinishData.JSONEntityData 	= exportDetails;
                            createJSONFinishData.Action 			= "updateExportDetalis";
                            createJSONFinishData.schemaName 		= schemaPackName;
                            createJSONFinishData.cdsName 			= cdsName;
                            $.ajax({
                                type				: "POST",
                                url					: "/" + schemaPackName + "/xsds/designer/ImportandExportService.xsjs",
                                contentType			: "application/json",
                                data				: JSON.stringify(createJSONFinishData),
                                dataType			: "json",
                                beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                                success				: function(response) {
                                    serverResponseExport.setText("Exporting Objects...");
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) serverResponseExport.setText(JSON.stringify(response.responseText));
                                    else serverResponseExport.setText("Invalid Service Name");
                                },
                            });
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
          
        configmainMenuBar = new sap.ui.commons.MenuBar();
        
        var fileMenu = new sap.ui.commons.MenuItem({
            text: "File"
        });
        configmainMenuBar.addItem(fileMenu);
        var fileSubMenu = new sap.ui.commons.Menu("configmenu");
        fileMenu.setSubmenu(fileSubMenu);
        var newMenuItem = new sap.ui.commons.MenuItem({
            text: "Export"
        });
        fileSubMenu.addItem(newMenuItem);
        newMenuItem.attachSelect(handleExport);
        var deleteMenuItem = new sap.ui.commons.MenuItem({
            text: "Import"
        });
        fileSubMenu.addItem(deleteMenuItem);
        deleteMenuItem.attachSelect(handleImport);
       
        var saveAsMenuItem = new sap.ui.commons.MenuItem({
            text: "Save As"
        });
        fileSubMenu.addItem(saveAsMenuItem);
        saveAsMenuItem.attachSelect(handleSaveAs);
        return configmainMenuBar;
    }
});