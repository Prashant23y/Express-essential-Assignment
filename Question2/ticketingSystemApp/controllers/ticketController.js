const ticketModel = require("../models/ticketModel");

const getAll = (req, res) => {
  try {
    const tickets = ticketModel.getAllTickets();
    res.status(200).json(tickets);
  } catch (err) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getById = (req, res) => {
  try {
    const ticket = ticketModel.getTicketById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    res.status(200).json(ticket);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const create = (req, res) => {
  try {
    const { title, description, priority, user } = req.body;
    const ticketData = {
      title,
      description,
      priority,
      user,
      status: "pending", // default status
      createdAt: new Date().toISOString(),
    };
    const newTicket = ticketModel.addTicket(ticketData);
    res.status(201).json(newTicket);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const update = (req, res) => {
  try {
    const updates = {};
    const { title, description, priority } = req.body;
    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (priority !== undefined) updates.priority = priority;
    updates.updatedAt = new Date().toISOString();

    const updated = ticketModel.updateTicketById(req.params.id, updates);
    if (!updated) return res.status(404).json({ message: "Ticket not found" });
    res.status(200).json(updated);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const remove = (req, res) => {
  try {
    const deleted = ticketModel.deleteTicketById(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Ticket not found" });
    res.status(200).json({ message: "Ticket deleted", deleted });
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const resolveTicket = (req, res) => {
  try {
    const ticket = ticketModel.getTicketById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    if (ticket.status === "resolved") {
      return res.status(400).json({ message: "Ticket already resolved" });
    }
    const updated = ticketModel.updateTicketById(req.params.id, {
      status: "resolved",
      resolvedAt: new Date().toISOString(),
    });
    res.status(200).json(updated);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  resolveTicket,
};
