var returnedID = "The Value Is Empty";
var attData = '';
var attchArr = [];
var slctdFileName = null;
var slctdFileType = null;
var slctdId = null;
sap.ui.jsview("problem.RCAnalysis_modification", {
    /**
     * Specifies the Controller belonging to this View. In the case that it is
     * not implemented, or that "null" is returned, this View does not have a
     * Controller.
     *
     * @memberOf reportproblem.login
     */
    getControllerName: function() {
        return "problem.RCAnalysis_modification";
    },
    /**
     * Is initially called once after the Controller has been instantiated. It
     * is the place where the UI is constructed. Since the Controller is given
     * to this method, its event handlers can be attached right away.
     *
     * @memberOf reportproblem.login
     */
    createContent: function(oController) {
        console.log('Screen: RCAnalysis_modification.view.js');
        var rcaFactorNameCombo = null;
        var rcaFactorNameComboLebel = null;
        var rcaFactorDescLabel = null;
        var rcaFactorDescTF = null;
        var factorTypeL = null;
        var checkListIdLabel = null;
        var checkListIdCombo = null;
        var problemIdLabel = null;
        var problemIdCombo = null;
        var factorTypeDropDown = null;
        var attachemntsL = null;
        var RcaSummaryTF = null;
        var oFileUploader = null;
        var oFileUploader1 = null;
        var oFileUploader2 = null;
        var oFileUploader3 = null;
        var oFileUploader4 = null;
        var oFileUploader5 = null;
        var checklistSelecteddata = '';
        var deleteRcaFactorButton = null;
        var investigationArr = {};
        var checkBox = [];
        var detailsPanel = [];
        var RcaSummaryTF = [];
        var test = [];
        var checkListArray = [];
        var TArray = {};
        var prblmid = null;
        var ChecklistretriveArray = {};
        var checkListDataItemLayout = [];
        var checkListCellMLC1 = [];
        var checkListCell = [];
        var createRcaFactorButton = [];
        var RcaFactorL = null;
        var RcaFactorDropDown = [];
        // -----------------------------
        var rcaFactorModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '680px',
            columns: 5,
            widths: ['100px', '200px', '250px', '110px', '10px']
        });

        function CheckboxClick(event) {
                var data = {};
                var attrName = event.getSource().getText();
                var value = event.getSource().getChecked();
                data.KeyValue = attrName;
                data.Value = value;
                checkListArray[checkListArray.length] = data;
                console.log('checkListArray--', checkListArray);
            }
            // -----------------------	
        rcaFactorNameFlag = true;
        rcaFactorDescTFFlag = true;
        factorTypeL = new sap.ui.commons.Label({
            text: " FactorType:",
            labelFor: "factorTypeDropDown"
        });
        checkListIdLabel = new sap.ui.commons.Label({
            text: "Select CheckList :",
            required: true,
            labelFor: "checkListIdCombo"
        });
        problemIdLabel = new sap.ui.commons.Label({
            text: "Problem ID :",
            required: true,
            labelFor: "problemIdCombo"
        });
        problemIdCombo = new sap.ui.commons.DropdownBox({
            change: function() {
                problemIdCombo.setValue(this.getValue());
                console.log('ComboBoxChange:', this.getValue());
                var selecproblemid = problemIdCombo.getValue();
                loadretriveproblemiddata(selecproblemid);
            }
        });
        problemIdCombo.setEditable(true);
        problemIdCombo.setTooltip("Problem ID");
        loadAppUserData();
        createRcaFactorComponents();

        function loadretriveproblemiddata(problemid) {
            refreshalldata()
            var rcarecommndretrivedataarr = null;
            loadrcarecommendData(problemid)
            var problemidviewData = {};
            var problemidretriveArr = {};
            problemidviewData.EntityName = "RcaChecklist";
            problemidviewData.Condition = [{
                ColumnName: "ProblemId",
                Value: problemid
            }];
            problemidviewData.schemaName = schemaPackName;
            problemidviewData.cdsName = cdsName;
            problemidviewData.OrderBy = [{
                ColumnName: "ProblemId",
                Desc: false
            }];
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(problemidviewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(retrivedata) {
                    console.log('data in load RcaChecklist: ', retrivedata);
                    problemidretriveArr = retrivedata;
                    console.log('problemidretriveArr first: ', problemidretriveArr, 'retrivedatalength:', retrivedata.length);
                    if (retrivedata.length > 0) {
                        for (var retriveindex = 0; retriveindex < retrivedata.length; ++retriveindex) {
                            var retrivercaName = problemidretriveArr[retriveindex].RcaName.Name;
                            var retrivercaSummary = problemidretriveArr[retriveindex].RcaSummary;
                            var retrivechecklistdata = problemidretriveArr[retriveindex].RcaChecklist1;
                            retrivechecklistdata = retrivechecklistdata.split(',');
                            console.log('retrivechecklistdata:', retrivechecklistdata);
                            for (var panelno = 0; panelno < detailsPanel.length; panelno++) {
                                if (retrivercaName == detailsPanel[panelno].getText()) {
                                    RcaSummaryTF[panelno].setValue(retrivercaSummary)
                                    console.log("retrivercaSummary :::::::;;", retrivercaSummary)
                                    Checkdatalength = checkListCell[panelno].getRows()
                                    for (var chk = 0; chk < Checkdatalength.length; chk++) {
                                        //code
                                        if (retrivechecklistdata.length > 0) {
                                            for (var checkindex = 0; checkindex < retrivechecklistdata.length; checkindex++) {
                                                console.log('retrivechecklistdata[0]:', retrivechecklistdata[0]);
                                                var retrivechecklistdataString = retrivechecklistdata[checkindex];
                                                if (retrivechecklistdataString.includes(checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0].getText())) {
                                                    checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0].setChecked(true);
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadrcarecommendData(problemid) {
                refreshalldata();
                var rcaecommendData = {};
                var rcarecommndretrivedataarr = {};
                rcaecommendData.EntityName = "RcaRecommandedAction";
                rcaecommendData.Condition = [{
                    ColumnName: "ProblemId",
                    Value: problemid
                }];
                rcaecommendData.schemaName = schemaPackName;
                rcaecommendData.cdsName = cdsName;
                rcaecommendData.OrderBy = [{
                    ColumnName: "RecommendedAction",
                    Desc: false
                }];
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(rcaecommendData),
                    dataType: "json",
                    async: false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(rcarecommndretrivedata) {
                        rcarecommndretrivedataarr = rcarecommndretrivedata;
                        if (rcarecommndretrivedata.length > 0) {
                            for (var retriveindex = 0; retriveindex < rcarecommndretrivedata.length; ++retriveindex) {
                                var retrivercaName = rcarecommndretrivedataarr[retriveindex].RcaName.Name;
                                var retriveRecommendedAction = rcarecommndretrivedataarr[retriveindex].RecommendedAction;
                                for (var panelno = 0; panelno < detailsPanel.length; panelno++) {
                                    if (retrivercaName == detailsPanel[panelno].getText()) {
                                        RcaFactorDropDown[panelno].setValue(retriveRecommendedAction);
                                        console.log("retriveRecommendedAction::::::" + retriveRecommendedAction);
                                        console.log('recommendproblemidretriveArr::::::: ', rcarecommndretrivedataarr);
                                    }
                                }
                            }
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            /* Refreshing all the data after selection */
        function refreshalldata() {
            for (var panelno = 0; panelno < detailsPanel.length; panelno++) {
                RcaSummaryTF[panelno].setValue('')
                Checkdatalength = checkListCell[panelno].getRows()
                for (var chk = 0; chk < Checkdatalength.length; chk++) {
                    checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0].setChecked(false);
                }
            }
        }

        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "RcaFactor";
            //viewData.Condition = {};
            //viewData.Projection = {Name:true,Description:true,FactorType:true,AttributeSetColumn:ATTR_SET_PROJECTION};
            viewData.OrderBy = [{
                ColumnName: "Name",
                Desc: false
            }];
            viewData.Limit = 500;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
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
                    console.log('data in load RCAFactor: ', data);
                    investigationArr = data;
                    console.log('investigationArr first: ', investigationArr);
                    setLayouts();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function createRcaFactorComponents() {
            console.log('createRcaFactorComponents');
            rcaFactorNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    NameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", " Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", " Name", ValidationMessages.ATA_0036_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", " Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", " Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        NameFlag = true;
                    }
                }
            });
            rcaFactorNameCombo.setPlaceholder("Enter RcaFactor Name");
            rcaFactorNameCombo.setTooltip("This field should be Alphabet");
            rcaFactorNameCombo.setEditable(true);
            rcaFactorNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctRcaFactor>Name}"
            });
            rcaFactorNameComboLebel = new sap.ui.commons.Label({
                text: "RcaFactor Name:",
                required: true,
                //labelFor : "rcaFactorNameCombo"
            });
            rcaFactorDescLabel = new sap.ui.commons.Label({
                text: " RcaFactor Desc:",
                labelFor: "rcaFactorDescTF"
            });
            // create rcaFactor Description text field.
            rcaFactorDescTF = new sap.ui.commons.TextField({
                change: function() {
                    DescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", " Description", ValidationMessages.ATA_0077_CERTIDESC_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", " Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        rcaFactorDescTFFlag = true;
                    }
                }
            });
            var FactorType = new sap.ui.commons.ListBox({
                items: [
                    new sap.ui.core.ListItem({
                        text: "Man"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Machine"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Material"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Manufacturing Process"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Process Step"
                    }),
                    new sap.ui.core.ListItem({
                        text: "System"
                    })
                ]
            });
            factorTypeDropDown = new sap.ui.commons.DropdownBox({
                tooltip: "Please Select FactorType.",
                displaySecondaryValues: false,
                "association:listBox": FactorType
            });
            checkListIdCombo = new sap.ui.commons.DropdownBox();
            checkListIdCombo.setEditable(true);
            checkListIdCombo.setTooltip("Select CheckList");
            // create rcaFactor name Components.
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }

        function setLayouts() {
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "RcaFactor";
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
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
                    console.log('data 123 data 4', data);
                    if (data != "") {
                        var tt = 0;
                        // Upload vars -start
                        var viewData = {};
                        viewData.EntityName = "TicketDetails";
                        viewData.Projection = {
                            TicketID: true,
                        };
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName = cdsName;
                        viewData.OrderBy = [{
                            ColumnName: "TicketID",
                            Desc: true
                        }];
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            async: false,
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(result) {
                                if (result.length > 0) {
                                    console.log("In success..");
                                    console.log("Into Success: ", result, " result.lenght", result.length);
                                    problemIdCombo.addItem(new sap.ui.core.ListItem({
                                        text: '---Select---'
                                    }));
                                    for (var i = 0; i < result.length; i++) {
                                        problemIdCombo.addItem(new sap.ui.core.ListItem({
                                            text: result[i].TicketID
                                        }));
                                    }
                                } else {
                                    console.log("There are no comments available for this Tickets..");
                                }
                            }
                        });
                        //Upload var -end
                        rcaFactorModificationLayout.createRow(problemIdLabel, problemIdCombo);
                        for (var indexInner = 0; indexInner < investigationArr.length; indexInner++) {
                            console.log('check var: ', investigationArr[indexInner].CheckListID.CheckListName);
                            var TempRCAFacName = data[indexInner].Name;
                            var tempChckData = {};
                            oFileUploader = new sap.ui.commons.FileUploader({
                                name: "Attachments",
                                maximumFileSize: 300,
                                mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
                                fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
                                uploadOnChange: false,
                                multiple: false,
                                fileSizeExceed: function(oEvent) {
                                    // fileData =
                                    // oEvent.getParameter("fileName");
                                    var sName = oEvent.getParameter("fileName");
                                    var fSize = oEvent.getParameter("fileSize");
                                    var fLimit = oFileUploader.getMaximumFileSize();
                                    sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
                                },
                                change: function(oEvent) {
                                    isFileSelected = true;
                                    console.log('problemIdCombo.getValue() inside:', problemIdCombo.getValue());
                                    oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                        name: "TickedId",
                                        value: problemIdCombo.getValue()
                                    }));
                                    //attachmentsAddButton.setEnabled(true);
                                },
                                typeMissmatch: function(oEvent) {
                                    var sName = oEvent.getParameter("fileName");
                                    var sType = oEvent.getParameter("fileType");
                                    var sMimeType = oFileUploader.getMimeType();
                                    if (!sMimeType) {
                                        sMimeType = oFileUploader.getFileType();
                                    }
                                    sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
                                },
                            });
                            RcaSummaryTF[indexInner] = new sap.ui.commons.TextArea({
                                tooltip: 'Please Enter Your Comments Here.',
                                width: '250px',
                                editable: false
                            });
                            console.log('NewRcaNameafter:', RcaSummaryTF);
                            RcaSummaryL = new sap.ui.commons.Label({
                                text: "Summary:",
                                labelFor: "RcaSummaryTF",
                                required: true
                            });
                            //var attachemntsL = 'attachemntsL'+data[indexInner].Name
                            attachemntsL = new sap.ui.commons.Label({
                                text: "Attachments:",
                                labelFor: "oFileUploader"
                            });
                            checkListDataItemLayout[indexInner] = new sap.ui.commons.layout.MatrixLayout({
                                layoutFixed: true,
                                width: '660px',
                                columns: 2,
                                widths: ['150px', '510px']
                            });
                            console.log('1234');
                            // Getting check lists -- start
                            var tempvar = data[indexInner].CheckListID.CheckListName;
                            var oAttributeMapData = {};
                            var chklist = {};
                            oAttributeMapData.EntityName = "CheckListItems";
                            oAttributeMapData.Condition = [{
                                ColumnName: "CheckListName",
                                Value: data[indexInner].CheckListID.CheckListName
                            }];
                            oAttributeMapData.schemaName = schemaPackName;
                            oAttributeMapData.cdsName = cdsName;
                            checkListCell[indexInner] = new sap.ui.commons.layout.MatrixLayout({
                                layoutFixed: true,
                                width: '660px',
                                columns: 1
                            });
                            TestMatrixlayout = new sap.ui.commons.layout.MatrixLayout({
                                layoutFixed: true,
                                width: '660px',
                                columns: 1
                            });
                            RcaFactorL = new sap.ui.commons.Label({
                                text: "Recommended Action:",
                                labelFor: "RcaFactorDropDown",
                                required: true
                            });
                            RcaFactorDropDown[indexInner] = new sap.ui.commons.DropdownBox({
                                tooltip: "Please Select Recommended RCA Factor for Content."
                            });
                            var actionData = {};
                            actionData.EntityName = "Action";
                            actionData.EntityName = "Action";
                            actionData.Projection = {
                                Name: true,
                            };
                            actionData.OrderBy = [{
                                ColumnName: "Name",
                                Desc: false
                            }];
                            actionData.schemaName = schemaPackName;
                            actionData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(actionData),
                                dataType: "json",
                                async: false,
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(result) {
                                    if (result.length > 0) {
                                        console.log("RCA Factor Recommanded Actions..");
                                        console.log("RCA Factor Recommanded Actions: ", result, " result.lenght", result.length);
                                        RcaFactorDropDown[indexInner].addItem(new sap.ui.core.ListItem({
                                            text: 'Select'
                                        }));
                                        for (var i = 0; i < result.length; i++) {
                                            RcaFactorDropDown[indexInner].addItem(new sap.ui.core.ListItem({
                                                text: result[i].Name
                                            }));
                                        }
                                    } else {
                                        console.log("There are no comments available for this Tickets..");
                                    }
                                }
                            });
                            // RCA Factor Recommanded Actions - end
                            var tt1 = 0;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(oAttributeMapData),
                                dataType: "json",
                                async: false,
                                beforeSend: function(data1) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data1) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(data1) {
                                    chklist = data1;
                                    console.log('data[indexInner].CheckListID.CheckListName in success: ', tempvar);
                                    console.log('chklist: ', chklist);
                                    console.log('data1: ', data1);
                                    console.log('chklist after: ', chklist);
                                    for (var indexInner1 = 0; indexInner1 < chklist.length; indexInner1++) {
                                        console.log('chklist[0].CheckListName-', chklist[indexInner1].CheckListItemName);
                                        checkBox[tt1] = new sap.ui.commons.CheckBox({
                                            text: chklist[indexInner1].CheckListItemName,
                                            //checked: stringToBoolean("1"),
                                            editable: false
                                                //change: CheckboxClick,
                                        });
                                        checkBoxtext = new sap.ui.commons.CheckBox({
                                            text: chklist[indexInner1].CheckListItemName
                                        });
                                        ChecklistretriveArray = checkBox[tt1];
                                        checkListCell[indexInner].createRow(checkBox[tt1]);
                                        checkListCellMLC1[indexInner] = new sap.ui.commons.layout.MatrixLayoutCell();
                                        checkListCellMLC1[indexInner].setColSpan(4);
                                        checkListCellMLC1[indexInner].addContent(checkListCell[indexInner]);
                                        checkListDataItemLayout[indexInner].createRow(checkListCellMLC1[indexInner]);
                                        console.log('ChecklistValueArray:', checkBox[checkBox.length]);
                                        tempChckData.CLName0 = data[indexInner].CheckListID.CheckListName;
                                        tt1++;
                                    }
                                    console.log('checkBox arr new:', checkBox);
                                    tempChckData.CLIData0 = chklist;
                                    checkListDataItemLayout[indexInner].createRow(RcaSummaryL, RcaSummaryTF[indexInner]);
                                    checkListDataItemLayout[indexInner].createRow(RcaFactorL, RcaFactorDropDown[indexInner]);
                                    createRcaFactorButton[indexInner] = new sap.ui.commons.Button({
                                        text: "Save",
                                        style: sap.ui.commons.ButtonStyle.Accept,
                                        press: function() {
                                            if (problemIdCombo.getValue() != "---Select---") {
                                                console.log('SelectCheckListId:', checklistSelecteddata)
                                                console.log('SelectCheckListId:', checklistSelecteddata)
                                                console.log('chklistId:', chklist)
                                                checklistSelecteddata = '';
                                                var SaveButtonIndex = createRcaFactorButtonIndexbutton.getText();
                                                var RcaName = detailsPanel[SaveButtonIndex].getText();
                                                var RcaFactorDD = detailsPanel[SaveButtonIndex].getText();
                                                console.log('RcaName:', RcaName)
                                                Checkdatalength = checkListCell[SaveButtonIndex].getRows()
                                                for (var chk = 0; chk < Checkdatalength.length; chk++) {
                                                    var ChecklistdatacheckedItem = checkListCell[SaveButtonIndex].getRows()[chk].getCells()[0].getContent()[0];
                                                    checkdataflag = ChecklistdatacheckedItem.getChecked();
                                                    if (checkdataflag) {
                                                        console.log('checkdataflagnew:', checkdataflag)
                                                        console.log('checkdataflag:', checkListCell[SaveButtonIndex].getRows()[chk].getCells()[0].getContent()[0].getChecked())
                                                        attrName = checkListCell[SaveButtonIndex].getRows()[chk].getCells()[0].getContent()[0].getText();
                                                        console.log('checkdataflag:', checkListCell[SaveButtonIndex].getRows()[chk].getCells()[0].getContent()[0].getText());
                                                        checklistSelecteddata = checklistSelecteddata + attrName + ',';
                                                    }
                                                }
                                                RcaSummary = RcaSummaryTF[SaveButtonIndex].getValue();
                                                console.log('RcaSummary:', RcaSummary);
                                                RcaFactorDD = RcaFactorDropDown[SaveButtonIndex].getValue();
                                                console.log('RcaFactorDD:', RcaFactorDD);
                                                createRcaFactor(RcaName, checklistSelecteddata, RcaSummary, test, RcaFactorDD);
                                            }
                                        }
                                    });
                                    var createRcaFactorButtonIndexbutton = new sap.ui.commons.Button({
                                        text: indexInner,
                                        style: sap.ui.commons.ButtonStyle.Accept,
                                        enabled: true,
                                        press: function() {
                                            var SaveButtonIndex = createRcaFactorButtonIndexbutton.getText();
                                            var panelcontent = detailsPanel[SaveButtonIndex].getContent();
                                            var Checkdatalength = checkListCell[SaveButtonIndex].getRows()
                                            var Checkdatarows = checkListCell[SaveButtonIndex].getRows()[0].getCells()[0].getContent()[0].getText();
                                            var RcaSummary = RcaSummaryTF[SaveButtonIndex].getValue();
                                            var RcaFactorDD = RcaFactorDropDown[SaveButtonIndex].getValue();
                                            console.log('textbox:', panelcontent);
                                            console.log('RcaSummary:', RcaSummary);
                                            console.log('RcaFactorDD:', RcaFactorDD);
                                            console.log('sellectedpaneltext:', detailsPanel[SaveButtonIndex]);
                                            console.log('Checkdatarows:', Checkdatalength.length);
                                        }
                                    });
                                    checkListDataItemLayout[indexInner].createRow(createRcaFactorButton[indexInner], "");
                                }
                            });
                            console.log('problemIdCombo.getValue()', problemIdCombo.getValue());
                            detailsPanel[indexInner] = new sap.ui.commons.Panel({
                                width: "660px"
                            });
                            textpanel = new sap.ui.commons.Panel({
                                width: "660px"
                            });
                            detailsPanel[indexInner].setText(data[indexInner].Name);
                            detailsPanel[indexInner].setTitle(new sap.ui.core.Title({
                                text: data[indexInner].Name
                            }));
                            detailsPanel[indexInner].removeAllContent();
                            detailsPanel[indexInner].addContent(checkListDataItemLayout[indexInner]);
                            console.log('RcaFactorName:', detailsPanel[indexInner]);
                            var serverResponseMLC1 = 'serverResponseMLC1' + data[indexInner].Name;
                            serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
                            serverResponseMLC1.setColSpan(4);
                            serverResponseMLC1.addContent(detailsPanel[indexInner]);
                            rcaFactorModificationLayout.createRow(serverResponseMLC1);
                        } 
                        serverResponseMLC12 = new sap.ui.commons.layout.MatrixLayoutCell();
                        serverResponseMLC12.setColSpan(4);
                        serverResponseMLC12.addContent(ServerResponse);
                        rcaFactorModificationLayout.createRow(serverResponseMLC12);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            console.log('In setLayouts investigationArr ', investigationArr);
            console.log('investigationArr.length ', investigationArr.length);
        }

        function stringToBoolean(string) {
            switch (string.toLowerCase()) {
                case "true":
                case "yes":
                case "1":
                    return true;
                case "false":
                case "no":
                case "0":
                case null:
                    return false;
                default:
                    return Boolean(string);
            }
        }

        function createRcaFactor(racName, checklistSelecteddata, RcaSummaryTF, test, RcaFactorDD) {
                console.log('data', racName);
                console.log('chklist', checklistSelecteddata);
                console.log('test arr: ', test.length);
                console.log('TArray.rcaN:', TArray.rcaN);
                console.log('RcaFactorDD : ', RcaFactorDD);
                var createJSONData = {};
                var datasave = {};
                datasave.ProblemId = problemIdCombo.getValue();
                datasave.rcaCheckData = checklistSelecteddata;
                datasave.racName = racName;
                /* RcaSummaryData*/
                datasave.RcaSummary = RcaSummaryTF;
                datasave.RecommendedAction = RcaFactorDD;
                datasave.schemaName = schemaPackName;
                datasave.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/report_problem/RCAFactorAction.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(datasave),
                    dataType: "json",
                    async: false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        alert('Success..');
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            ////////////////////////////////////////////////////////////////////////////////
            //---------------------------------------------------------
        var problemLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '610px',
            columns: 5,
            widths: ['140px', '270px', '110px', '80px', '10px']
        });
        return rcaFactorModificationLayout;
    }
});