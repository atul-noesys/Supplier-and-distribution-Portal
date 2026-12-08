"use client";

import PDFViewerModal from "@/components/common/PDFViewerModal";
import Badge from "@/components/ui/badge/Badge";
import { MultiFileInput } from "@/components/ui/infoveave-components/MultiFileInput";
import { TextInput } from "@/components/ui/infoveave-components/TextInput";
import { useStore } from "@/store/store-context";
import { RowData } from "@/types/nguage-rowdata";
import { QueryKeys } from "@/types/query-keys";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { MdClose, MdDone } from "react-icons/md";
import { toast } from "react-toastify";

const tableStyles = `
  .delivery-table td {
    word-break: break-word;
    overflow-wrap: break-word;
  }
`;

const getStatusColor = (
    status: string,
): "primary" | "success" | "error" | "warning" | "info" | "light" | "dark" | "orange" => {
    const lowerStatus = status?.toLowerCase() || "";
    switch (lowerStatus) {
        case "delivered":
        case "completed":
        case "approved":
        case "ready to ship":
            return "success";
        case "pending":
        case "in transit":
            return "orange";
        case "shipped":
        case "processing":
            return "info";
        case "cancelled":
        case "failed":
            return "error";
        default:
            return "primary";
    }
};

const HIDDEN_COLUMNS = ["ROWID", "InfoveaveBatchId", "supplier_id", "vendor_name", "step_history"];
const HIDDEN_COLUMNS_MODAL = ["ROWID", "InfoveaveBatchId", "step_history", "actual_delivery_date", "delivery_accepted_by"];


export default observer(function DeliveryPage() {
    const { nguageStore } = useStore();
    const user = nguageStore.currentUser;
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
    const [relatedDocuments, setRelatedDocuments] = useState<string[]>([]);
    const [openDocumentsString, setOpenDocumentsString] = useState<string | null>(null);
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const [loadingPdf, setLoadingPdf] = useState(false);
    const [pdfError, setPdfError] = useState<string | null>(null);
    const [stepHistory, setStepHistory] = useState<string | null>(null);
    const [headerName, setHeaderName] = useState<string>("");
    const previousUrlRef = useRef<string | null>(null);

    // Modal states
    const [showAcceptModal, setShowAcceptModal] = useState(false);
    const [acceptModalData, setAcceptModalData] = useState<RowData | null>(null);
    const [acceptModalLoading, setAcceptModalLoading] = useState(false);
    const [acceptModalError, setAcceptModalError] = useState<string | null>(null);
    const [acceptModalRemarks, setAcceptModalRemarks] = useState<string>("");
    const [isUploadingDocument, setIsUploadingDocument] = useState(false);
    const [uploadMessage, setUploadMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
    const [isFetchingAcceptRow, setIsFetchingAcceptRow] = useState(false);
    const [acceptModalEdited, setAcceptModalEdited] = useState(false);
    const acceptModalEditedRef = useRef(false);



    // Fetch auth token
    const { data: authToken = null } = useQuery({
        queryKey: [QueryKeys.AuthToken],
        queryFn: () => localStorage.getItem("access_token"),
        staleTime: 0,
        gcTime: 0,
    });

    // Fetch shipment list data
    const { data: shipmentData = [], isLoading, error } = useQuery({
        queryKey: ["deliveryShipmentList", authToken],
        queryFn: async () => {
            try {
                const paginationData = await nguageStore.GetPaginationData({
                    table: "shipment_list",
                    skip: 0,
                    take: null,
                    NGaugeId: "71",
                });

                const result = Array.isArray(paginationData) ? paginationData : (paginationData?.data || []);
                // Filter to show both "In transit" and "Delivered" shipments
                return (result as RowData[]).filter(
                    (item) => {
                        const status = String(item.shipment_status || "").toLowerCase();
                        return status === "in transit" || status === "delivered";
                    }
                );
            } catch (err) {
                console.error("Error fetching shipment data:", err);
                throw err;
            }
        },
        staleTime: 0,
        enabled: !!authToken,
    });

    // Fetch ALL work orders for status updates/lookups
    const { data: allWorkOrders = [] } = useQuery({
        queryKey: ["workOrderItems", authToken],
        queryFn: async (): Promise<RowData[]> => {
            const response = await nguageStore.GetPaginationData({
                table: "work_order",
                skip: 0,
                take: 500,
                NGaugeId: "44",
            });
            let items = response?.data || response || [];
            return Array.isArray(items) ? (items as RowData[]) : [];
        },
        staleTime: 0,
        enabled: !!authToken,
    });

    // Fetch shipment items for mapping
    const { data: shipmentItems = [] } = useQuery({
        queryKey: ["shipmentItemsDelivery", authToken],
        queryFn: async (): Promise<RowData[]> => {
            try {
                const paginationData = await nguageStore.GetPaginationData({
                    table: "shipment_list_items",
                    skip: 0,
                    take: null,
                    NGaugeId: "72",
                });
                const result = Array.isArray(paginationData) ? paginationData : (paginationData?.data || []);
                return result as RowData[];
            } catch (err) {
                console.error("Error fetching shipment items:", err);
                return [];
            }
        },
        staleTime: 0,
        enabled: !!authToken,
    });



    // Get table columns from first row, excluding hidden columns
    const allColumns = shipmentData && shipmentData.length > 0 ? Object.keys(shipmentData[0]) : [];
    const columns = allColumns.filter((col) => !HIDDEN_COLUMNS.includes(col));



    // Fetch PDF document
    const fetchPdf = useCallback(async (docName: string | null) => {
        if (!docName) {
            setPdfUrl(null);
            return;
        }

        setLoadingPdf(true);
        setPdfError(null);

        try {
            const apiUrl = `/api/GetPdfUrl?attachment=${encodeURIComponent(docName)}`;

            const pdfResponse = await fetch(apiUrl, {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                },
            });

            if (!pdfResponse.ok) {
                throw new Error(
                    `Failed to fetch PDF: ${pdfResponse.status} ${pdfResponse.statusText}`,
                );
            }

            const pdfBlob = await pdfResponse.blob();
            const blobUrl = URL.createObjectURL(pdfBlob);
            if (previousUrlRef.current) {
                URL.revokeObjectURL(previousUrlRef.current);
            }
            previousUrlRef.current = blobUrl;
            setPdfUrl(blobUrl);
        } catch (err) {
            console.error("Failed to fetch PDF:", err);
            setPdfError(err instanceof Error ? err.message : "Failed to load PDF");
            setPdfUrl(null);
        } finally {
            setLoadingPdf(false);
        }
    }, [authToken]);

    // Handle PDF fetching when document selection changes
    useEffect(() => {
        fetchPdf(selectedDocument);
    }, [selectedDocument, fetchPdf]);

    // Handle viewing document
    const handleViewDocument = (docName: string | null, docs?: string[], stepHist?: string | null, header?: string) => {
        if (!docName) {
            setOpenDocumentsString(null);
            setSelectedDocument(null);
            setStepHistory(null);
            setHeaderName("");
            return;
        }
        if (docs && docs.length > 0) {
            setOpenDocumentsString(JSON.stringify(docs));
        } else {
            setOpenDocumentsString(docName);
        }
        setStepHistory(stepHist || null);
        setHeaderName(header || "");
        setSelectedDocument(null);
    };

    // Close PDF viewer
    const closePdfViewer = () => {
        setSelectedDocument(null);
        setOpenDocumentsString(null);
        setRelatedDocuments([]);
        setStepHistory(null);
        setHeaderName("");
        if (previousUrlRef.current) {
            URL.revokeObjectURL(previousUrlRef.current);
            previousUrlRef.current = null;
        }
        setPdfUrl(null);
    };

    // Normalize documents prop for PDFViewerModal to a string or undefined
    const documentsProp: string | string[] | undefined = (() => {
        if (openDocumentsString) return openDocumentsString;
        if (relatedDocuments && relatedDocuments.length > 0) return relatedDocuments;
        return undefined;
    })();

    // Handle Accept button click - fetch row data and open modal
    const handleAcceptDelivery = useCallback(async (rowId: string) => {
        // Reset modal error/remarks and edit-tracking
        setAcceptModalError(null);
        setAcceptModalRemarks("");
        setAcceptModalEdited(false);
        acceptModalEditedRef.current = false;

        // Try to find existing row locally to open modal immediately
        const existingRow = shipmentData.find((r) => String(r.ROWID || "") === String(rowId)) || null;
        setAcceptModalData(existingRow);
        setShowAcceptModal(true);

        // Fetch latest in background and update modal if user hasn't edited
        setIsFetchingAcceptRow(true);
        try {
            const rowData = await nguageStore.GetRowData(71, rowId, "shipment_list");
            if (rowData) {
                if (!acceptModalEditedRef.current) {
                    setAcceptModalData(rowData);
                }
            } else {
                if (!existingRow) {
                    setAcceptModalError("Failed to load shipment data");
                }
            }
        } catch (err) {
            console.error("Error fetching row data:", err);
            if (!existingRow) {
                setAcceptModalError(err instanceof Error ? err.message : "Failed to load shipment data");
            }
        } finally {
            setIsFetchingAcceptRow(false);
        }
    }, [nguageStore, shipmentData]);

    // Close accept modal
    const closeAcceptModal = () => {
        setShowAcceptModal(false);
        setAcceptModalData(null);
        setAcceptModalError(null);
        setAcceptModalRemarks("");
        setUploadMessage(null);
        setIsUploadingDocument(false);
        setIsFetchingAcceptRow(false);
        setAcceptModalEdited(false);
        acceptModalEditedRef.current = false;
    };

    // Helper function to update work order status
    const updateWorkOrderStatus = async (workOrderId: string, newStatus: string) => {
        try {
            console.log(`\n=== Updating Work Order Status ===`);
            console.log(`Work Order ID: ${workOrderId}`);
            console.log(`New Status: ${newStatus}`);
            console.log(`Total work orders available: ${allWorkOrders.length}`);

            // Find the work order by matching the expression field value
            const workOrder = allWorkOrders.find((wo) => {
                // Find the expression column (dynamic JSON key)
                const expressionKey = Object.keys(wo).find(
                    (key) => key.includes("expression") && key.includes("@po_number") && key.includes("@item_code")
                );

                // Get the expression value which is the concatenated po_number + item_code
                const woId = expressionKey ? String(wo[expressionKey] || "") : "";

                console.log(`Checking WO: ${woId} against ${workOrderId}`);
                return woId === workOrderId;
            });

            if (!workOrder) {
                console.error(`Could not find work order matching ID: ${workOrderId}`);
                console.log("Available work orders:", allWorkOrders.map(wo => {
                    const expressionKey = Object.keys(wo).find(
                        (key) => key.includes("expression") && key.includes("@po_number") && key.includes("@item_code")
                    );
                    return {
                        id: expressionKey ? wo[expressionKey] : "N/A",
                        po_number: wo.po_number,
                        item_code: wo.item_code,
                        ROWID: wo.ROWID
                    };
                }));
                throw new Error(`Work order not found: ${workOrderId}`);
            }

            if (!workOrder.ROWID) {
                console.error(`Work order found but has no ROWID: ${workOrderId}`);
                throw new Error(`Work order has no ROWID: ${workOrderId}`);
            }

            console.log(`Found work order with ROWID: ${workOrder.ROWID}`);

            // Fetch the full work order data
            const fullWorkOrderData = await nguageStore.GetRowData(44, String(workOrder.ROWID), 'work_order');

            if (!fullWorkOrderData) {
                console.error(`Could not fetch full work order data for ROWID: ${workOrder.ROWID}`);
                throw new Error(`Could not fetch work order data for ROWID: ${workOrder.ROWID}`);
            }

            console.log(`Fetched full work order data, current status: ${fullWorkOrderData.wo_status}`);

            // Spread the entire object and only update wo_status
            const updatedWorkOrder = {
                ...fullWorkOrderData,
                wo_status: newStatus,
            };

            console.log(`Updating work order with new status: ${newStatus}`);
            const result = await nguageStore.UpdateRowDataDynamic(
                updatedWorkOrder,
                String(workOrder.ROWID),
                44,
                'work_order'
            );

            if (!result.result) {
                const errorMsg = `Failed to update work order status: ${result.error}`;
                console.error(errorMsg);
                throw new Error(errorMsg);
            }

            console.log(`✓ Work order ${workOrderId} status updated to ${newStatus}`);
            // After updating the work order, adjust the purchase order status
            try {
                const poNumber = String(fullWorkOrderData.po_number || "");
                if (poNumber) {
                    const woArray = Array.isArray(allWorkOrders) ? allWorkOrders : (allWorkOrders || []);
                    const workOrdersForPo = (woArray as any[]).filter((w) => String(w.po_number || "") === poNumber);

                    if (workOrdersForPo.length > 0) {
                        const deliveredCount = workOrdersForPo.filter((w) => String(w.wo_status || "").toLowerCase() === "delivered").length;
                        const totalCount = workOrdersForPo.length;

                        let newPoStatus: string | null = null;
                        if (deliveredCount === (totalCount - 1)) {
                            newPoStatus = "Completed";
                        } else {
                            newPoStatus = "Partial";
                        }

                        if (newPoStatus) {
                            // Find the purchase_orders row for this PO number
                            const purchaseOrdersData = await nguageStore.GetPaginationData({
                                table: "purchase_orders",
                                skip: 0,
                                take: null,
                                NGaugeId: "66",
                            });
                            const poList = Array.isArray(purchaseOrdersData) ? purchaseOrdersData : (purchaseOrdersData?.data || []);
                            const poRow = (poList as any[]).find((p) => String(p.po_number || "") === poNumber);

                            if (poRow && poRow.ROWID) {
                                const updatedPO = { ...poRow, po_status: newPoStatus };
                                const poUpdate = await nguageStore.UpdateRowDataDynamic(
                                    updatedPO,
                                    String(poRow.ROWID),
                                    66,
                                    "purchase_orders"
                                );

                                if (!poUpdate.result) {
                                    console.error(`Failed to update purchase order ${poNumber}:`, poUpdate.error);
                                } else {
                                    console.log(`✓ Purchase order ${poNumber} status updated to ${newPoStatus}`);
                                    // Invalidate purchase order related queries
                                    queryClient.invalidateQueries({ queryKey: ["purchaseOrders"] });
                                    queryClient.invalidateQueries({ queryKey: ["poItems"] });
                                }
                            } else {
                                console.warn(`Purchase order row not found for PO number ${poNumber}`);
                            }
                        }
                    }
                }
            } catch (poErr) {
                console.error("Error updating purchase order status:", poErr);
            }
            // Invalidate work order queries to refresh the data
            queryClient.invalidateQueries({ queryKey: ["allWorkOrdersDelivery"] });
            queryClient.invalidateQueries({ queryKey: ["workOrderItems"] });
        } catch (error) {
            console.error(`✗ Error updating work order status for ${workOrderId}:`, error);
            throw error;
        }
    };

    // Handle submit accept delivery
    const handleSubmitAcceptDelivery = async () => {
        if (!acceptModalData) return;

        setAcceptModalLoading(true);

        try {
            // Get current user from store
            const currentUser = nguageStore.currentUser;
            const username = currentUser?.userName || "Unknown";

            // Get current date in ISO format
            const currentDate = new Date().toISOString().slice(0, 19) + 'Z';

            // Prepare updated data with actual delivery date and accepted by username
            const updatedData = {
                ...acceptModalData,
                actual_delivery_date: currentDate,
                delivery_accepted_by: username,
                remarks: acceptModalRemarks,
                shipment_status: "Delivered"
            };

            // Use UpdateRowDataDynamic to update the shipment record
            const result = await nguageStore.UpdateRowDataDynamic(
                updatedData,
                String(acceptModalData.ROWID),
                71,
                "shipment_list"
            );

            if (!result.result) {
                throw new Error(result.error || "Failed to accept delivery");
            }

            console.log("Delivery accepted successfully");
            toast.success("Shipment marked as delivered!");

            // Get shipment ID for finding associated items
            const shipmentId = String(acceptModalData.shipment_id || "");
            console.log(`Looking for items with shipment_id: ${shipmentId}`);
            console.log(`Current shipmentItems data:`, shipmentItems);

            // Find all items related to this shipment and update their work orders
            const itemsForShipment = shipmentItems.filter(
                (item) => String(item.shipment_id || "") === shipmentId
            );

            console.log(`Found ${itemsForShipment.length} items for shipment ${shipmentId}`);
            console.log("Items for shipment:", itemsForShipment);

            if (itemsForShipment.length === 0) {
                console.warn(`No items found for shipment ${shipmentId}. Work orders will not be updated.`);
                console.log("Debugging: Checking if shipment_id field exists in items...");
                console.log("Sample item structure:", shipmentItems[0]);
                toast.warning("No shipment items found. Work orders were not updated.");
            } else {
                // Update work order statuses to "Delivered"
                let successCount = 0;
                let failureCount = 0;

                for (const item of itemsForShipment) {
                    console.log(`Processing item:`, item);
                    if (item.work_order_id) {
                        console.log(`Updating work order: ${item.work_order_id}`);
                        try {
                            await updateWorkOrderStatus(String(item.work_order_id), "Delivered");
                            successCount++;
                        } catch (woError) {
                            console.error(`Failed to update work order ${item.work_order_id}:`, woError);
                            failureCount++;
                        }
                    } else {
                        console.warn(`Item has no work_order_id:`, item);
                    }
                }

                if (successCount > 0) {
                    toast.success(`${successCount} work order updated to "Delivered"`);
                }
                if (failureCount > 0) {
                    toast.error(`Failed to update ${failureCount} work order(s)`);
                }
            }

            // Invalidate the queries to refresh the data
            await queryClient.invalidateQueries({
                queryKey: ["deliveryShipmentList"]
            });
            await queryClient.invalidateQueries({
                queryKey: ["allWorkOrdersDelivery"]
            });

            closeAcceptModal();
        } catch (error) {
            console.error("Error accepting delivery:", error);
            const errorMessage = error instanceof Error ? error.message : "Failed to accept delivery";
            setAcceptModalError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setAcceptModalLoading(false);
        }
    };

    // Handle document upload
    const handleEditDocumentChange = async (files: any[] | undefined) => {
        if (!files || files.length === 0) return;

        setIsUploadingDocument(true);
        setUploadMessage(null);

        try {
            // Parse existing document paths from acceptModalData
            let existingDocPaths: string[] = [];
            if (acceptModalData?.document) {
                try {
                    const parsed = JSON.parse(String(acceptModalData.document));
                    if (Array.isArray(parsed)) {
                        existingDocPaths = parsed.map((d: any) => String(d));
                    } else if (parsed) {
                        existingDocPaths = [String(parsed)];
                    }
                } catch {
                    existingDocPaths = [String(acceptModalData.document)];
                }
            }

            // Normalize incoming values to File objects (some components pass { file } wrappers)
            const filesToUpload: File[] = files
                .map((fileItem: any) => (fileItem?.file ? fileItem.file : fileItem))
                .filter((file: File) => {
                    if (!file || !file.name) return false;
                    return !existingDocPaths.some((docPath) => docPath.includes(file.name));
                });

            if (filesToUpload.length === 0) {
                toast.error('No new files to upload');
                return;
            }

            const uploadResult = await nguageStore.UploadMultipleMedia(filesToUpload);
            console.log("Upload result:", uploadResult);

            if (uploadResult) {
                setAcceptModalEdited(true);
                acceptModalEditedRef.current = true;
                setAcceptModalData((prev) => {
                    if (!prev) return null;

                    // Normalize new upload result to an array of strings
                    const newDocs: string[] = Array.isArray(uploadResult)
                        ? uploadResult.map((d: any) => String(d))
                        : [String(uploadResult)];

                    const merged = [...existingDocPaths, ...newDocs];

                    return {
                        ...prev,
                        document: JSON.stringify(merged),
                    };
                });
                toast.success('File uploaded successfully');
            } else {
                setUploadMessage({ type: "error", text: "File upload failed" });
                toast.error('File upload failed');
            }
        } catch (error) {
            console.error("Upload error:", error);
            setUploadMessage({ type: "error", text: "An error occurred while uploading the file" });
            toast.error('An error occurred while uploading the file');
        } finally {
            setIsUploadingDocument(false);
        }
    };

    // Function to highlight search term in text
    const highlightText = (text: string | null | undefined, highlight: string) => {
        if (!text) return text;
        if (!highlight.trim()) return text;

        const regex = new RegExp(`(${highlight})`, "gi");
        const parts = text.split(regex);

        return parts.map((part, index) =>
            regex.test(part) ? (
                <span key={index} className="bg-yellow-300 dark:bg-yellow-400 dark:text-gray-900 font-semibold">
                    {part}
                </span>
            ) : (
                part
            )
        );
    };



    // Filter data based on search term
    const filteredData = !searchTerm.trim()
        ? shipmentData
        : shipmentData.filter((row) => {
            const shipmentIdStr = String(row.shipment_id || "").toLowerCase();
            const carrierName = String(row.carrier_name || "").toLowerCase();
            const invoiceId = String(row.invoice_id || "").toLowerCase();

            return (
                shipmentIdStr.includes(searchTerm.toLowerCase()) ||
                carrierName.includes(searchTerm.toLowerCase()) ||
                invoiceId.includes(searchTerm.toLowerCase())
            );
        });

    return (
        <div className="space-y-3">
            <style>{tableStyles}</style>
            <div className="rounded-xl border border-gray-200/90 bg-white shadow-sm dark:border-white/10 dark:bg-gray-900 overflow-hidden">
                {/* Header with Title and Search */}
                <div className="border-b border-gray-200 dark:border-white/5 bg-gray-50 dark:bg-white/5 px-4 py-2.5">
                    <div className="flex justify-between items-center gap-4">
                        <h2 className="text-[15px] font-semibold tracking-tight text-gray-900 dark:text-white">Delivery List</h2>
                        <div className="flex items-center gap-3 flex-1 max-w-115">
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    placeholder="Search by Shipment ID/Carrier/Invoice ID/Item Code/Item"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="h-8 w-full px-3 pr-8 border border-gray-200 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/15 text-sm"
                                />
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm("")}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                                        title="Clear search"
                                    >
                                        <MdClose className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="px-4 py-2.5">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-8">
                            <div className="animate-spin">
                                <div className="h-8 w-8 border-4 border-brand-500 border-t-transparent rounded-full"></div>
                            </div>
                        </div>
                    ) : error ? (
                        <div className="flex items-center justify-center py-8">
                            <p className="text-error-600 dark:text-error-400">
                                Failed to fetch shipment data
                            </p>
                        </div>
                    ) : filteredData.length === 0 ? (
                        <div className="flex items-center justify-center py-8">
                            <p className="text-gray-600 dark:text-gray-400">
                                {searchTerm ? "No shipments match your search" : "No shipments found"}
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-hidden rounded-xl border border-gray-200/90 bg-white shadow-sm dark:border-white/10 dark:bg-gray-900">
                            <div className="w-full">
                                <table className="delivery-table w-full table-fixed">
                                    <thead>
                                        <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/70">
                                            {columns.map((col) => (
                                                <th
                                                    key={col}
                                                    className="px-2 py-2 text-left font-medium text-gray-500 dark:text-gray-400 text-[11px] uppercase tracking-wider"
                                                >
                                                    {col
                                                        .replace(/_/g, " ")
                                                        .replace(/\b\w/g, (l) => l.toUpperCase())}
                                                </th>
                                            ))}
                                            <th className="px-2 py-2 text-left font-medium text-gray-500 dark:text-gray-400 text-[11px] uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredData.map((row, index) => {
                                            const shipmentId = String(row.shipment_id || "");

                                            return (
                                                <React.Fragment key={row.ROWID || index}>
                                                    {/* Shipment Header Row */}
                                                    <tr
                                                        className="border-b border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/2 transition-colors"
                                                    >
                                                        <td className="pl-2 pr-1 py-2 text-gray-700 dark:text-gray-300 font-semibold text-sm">

                                                            {searchTerm ? highlightText(String(row[columns[0]] || ""), searchTerm) : String(row[columns[0]] || "")}

                                                        </td>
                                                        {columns.slice(1).map((col) => {
                                                            const value = row[col];

                                                            // Check if it's a status field
                                                            if (
                                                                col.toLowerCase().includes("status") ||
                                                                col.toLowerCase().includes("state")
                                                            ) {
                                                                const isShipmentStatus = col.toLowerCase() === "shipment_status";
                                                                return (
                                                                    <td key={col} className={isShipmentStatus ? "px-1 py-2 w-28" : "px-1 py-2"}>
                                                                        {value && <Badge color={getStatusColor(String(value))} variant="solid" size="sm">
                                                                            {String(value)}
                                                                        </Badge>
                                                                        }
                                                                    </td>
                                                                );
                                                            }

                                                            // Check if it's a date field
                                                            if (col.toLowerCase().includes("date")) {
                                                                return (
                                                                    <td
                                                                        key={col}
                                                                        className="px-2 py-2 text-gray-600 dark:text-gray-400 text-sm"
                                                                    >
                                                                        {value
                                                                            ? new Date(String(value)).toLocaleDateString()
                                                                            : "-"}
                                                                    </td>
                                                                );
                                                            }

                                                            // Check if it's a document field
                                                            if (col.toLowerCase().includes("document")) {
                                                                return (
                                                                    <td key={col} className="px-2 py-2">
                                                                        {value ? (
                                                                            <button
                                                                                onClick={() => handleViewDocument(value as string, undefined, row.step_history as string | null, String(row.shipment_id || ""))}
                                                                                className="cursor-pointer hover:opacity-75 transition-opacity"
                                                                                title="View document"
                                                                            >
                                                                                <AiOutlineEye className="ml-6 w-5 h-5 text-blue-600 dark:text-blue-400" />
                                                                            </button>
                                                                        ) : (
                                                                            <AiOutlineEyeInvisible className="ml-6 w-5 h-5 text-gray-400 dark:text-gray-500" />
                                                                        )}
                                                                    </td>
                                                                );
                                                            }

                                                            // Default cell rendering with highlight
                                                            return (
                                                                <td
                                                                    key={col}
                                                                    className="px-2 py-2 text-gray-600 dark:text-gray-400 text-sm"
                                                                >
                                                                    {searchTerm ? highlightText(String(value || "-"), searchTerm) : String(value || "-")}
                                                                </td>
                                                            );
                                                        })}
                                                        <td className="px-2 py-2 text-center">
                                                            {user?.roleId !== 10 && String(row.shipment_status || "").toLowerCase() !== "delivered" && (
                                                                <button
                                                                    onClick={() => handleAcceptDelivery(String(row.ROWID || ""))}
                                                                    className="px-3 py-1 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded text-sm flex items-center gap-1 justify-center whitespace-nowrap"
                                                                >
                                                                    Accept
                                                                </button>
                                                            )}
                                                        </td>
                                                    </tr>
                                                </React.Fragment>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* PDF Viewer Modal */}
            <PDFViewerModal
                documents={documentsProp}
                pdfUrl={pdfUrl}
                loadingPdf={loadingPdf}
                pdfError={pdfError}
                onClose={closePdfViewer}
                onRetry={(doc: string) => setSelectedDocument(doc)}
                onDocumentSelect={(doc: string) => setSelectedDocument(doc)}
                stepHistory={stepHistory}
                headerName={headerName}
            />

            {/* Accept Delivery Modal */}
            {showAcceptModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-2/3 max-h-5/6 flex flex-col overflow-hidden">
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 px-3 py-2 bg-gray-50 dark:bg-white/5">
                            <h2 className="text-[15px] font-semibold tracking-tight text-gray-900 dark:text-white">
                                Accept Delivery
                            </h2>
                            <button
                                onClick={closeAcceptModal}
                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                            >
                                <MdClose className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-4">
                            {acceptModalError ? (
                                <div className="flex items-center justify-center py-8">
                                    <p className="text-error-600 dark:text-error-400">
                                        {acceptModalError}
                                    </p>
                                </div>
                            ) : acceptModalData ? (
                                <div className="grid grid-cols-3 gap-4">
                                    {/* Display all fields as disabled except documents and remarks */}
                                    {(() => {
                                        const entries = Object.entries(acceptModalData);
                                        const regularEntries = entries.filter(([key]) => !HIDDEN_COLUMNS_MODAL.includes(key) && !key.toLowerCase().includes("document") && !key.toLowerCase().includes("remark"));
                                        const docRemarkEntries = entries.filter(([key]) => (key.toLowerCase().includes("document") || key.toLowerCase().includes("remark")));
                                        return [...regularEntries, ...docRemarkEntries];
                                    })().map(([key, value]) => {
                                        const isDocument = key.toLowerCase().includes("document");
                                        const isRemark = key.toLowerCase().includes("remark");
                                        const isDisabled = !isDocument && !isRemark;

                                        return (
                                            <div key={key}>
                                                {isDocument ? (
                                                    <div>
                                                        <MultiFileInput
                                                            label="Document"
                                                            maxFiles={5}
                                                            accept=".pdf"
                                                            multiple={true}
                                                            className="w-full"
                                                            onValueChange={handleEditDocumentChange}
                                                            error={uploadMessage?.type === "error" ? uploadMessage.text : undefined}
                                                        />
                                                        {acceptModalData.document && (
                                                            <p className="text-xs text-green-600 dark:text-gray-400 mt-1">
                                                                <span className="text-blue-600 dark:text-blue-400">Current:</span> {(() => {
                                                                    try {
                                                                        const parsed = JSON.parse(acceptModalData.document as string);
                                                                        if (Array.isArray(parsed)) {
                                                                            return parsed
                                                                                .map((f: string) => (f ? f.split("/").pop() : ""))
                                                                                .filter(Boolean)
                                                                                .join(", ");
                                                                        }
                                                                        return String(parsed).split("/").pop() || String(parsed);
                                                                    } catch {
                                                                        return String(acceptModalData.document);
                                                                    }
                                                                })()}
                                                            </p>
                                                        )}
                                                    </div>
                                                ) : isRemark ? (
                                                    <TextInput
                                                        label={key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                                        type="text"
                                                        value={acceptModalRemarks}
                                                        onValueChange={(v) => setAcceptModalRemarks(v ?? "")}
                                                        placeholder="Add remarks"
                                                    />
                                                ) : key.toLowerCase().includes("status") || key.toLowerCase().includes("state") ? (
                                                    <div>
                                                        <label className="block text-xs text-black dark:text-gray-300 mb-2">
                                                            {key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                                        </label>
                                                        <Badge color={getStatusColor(String(value))} variant="solid">
                                                            {String(value)}
                                                        </Badge>
                                                    </div>
                                                ) : (
                                                    <TextInput
                                                        label={key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                                        type="text"
                                                        value={String(value || "-")}
                                                        disabled={isDisabled}
                                                        onValueChange={() => { }}
                                                    />
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="flex items-center justify-center py-8">
                                    <div className="text-center text-gray-600 dark:text-gray-400">
                                        No data available
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="border-t border-gray-200 dark:border-gray-700 px-3 py-2 bg-gray-50 dark:bg-white/5 flex justify-end gap-3">
                            <button
                                onClick={closeAcceptModal}
                                className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-md focus:border-brand-400 focus:ring-2 focus:ring-brand-500/15 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmitAcceptDelivery}
                                disabled={acceptModalLoading || isUploadingDocument}
                                className="px-4 py-2 bg-brand-600 hover:bg-brand-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors flex items-center gap-2 justify-center"
                            >
                                {acceptModalLoading ? (
                                    <>
                                        <div className="animate-spin">
                                            <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                                        </div>
                                        Accepting Delivery...
                                    </>
                                ) : (
                                    <>
                                        <MdDone className="w-5 h-5" />
                                        Accept Delivery
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
});
